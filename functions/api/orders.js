import { json, readJson, phoneDigits } from '../_lib.js';

export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ error: 'المتجر غير مربوط بقاعدة البيانات بعد. أكمل إعداد Cloudflare D1.' }, 503);
  const body = await readJson(request);
  if (!body || !Array.isArray(body.items) || body.items.length < 1 || body.items.length > 20) return json({ error: 'السلة غير صالحة. راجع المنتجات وحاول مجددًا.' }, 400);
  const name = String(body.customer_name || '').trim().slice(0,100);
  const phone = String(body.phone || '').trim().slice(0,30);
  const phoneNorm = phoneDigits(phone);
  const city = String(body.city || '').trim().slice(0,80);
  const area = String(body.area || '').trim().slice(0,100);
  const address = String(body.address || '').trim().slice(0,400);
  const notes = String(body.notes || '').trim().slice(0,500);
  if (name.length < 2 || phoneNorm.length < 8 || phoneNorm.length > 15 || city.length < 2 || address.length < 4) return json({ error: 'تأكد من الاسم ورقم الهاتف والمدينة والعنوان.' }, 400);

  const quantities = new Map();
  for (const item of body.items) {
    const id = String(item.id || ''); const qty = Number(item.quantity);
    if (!/^[a-z0-9-]{3,64}$/.test(id) || !Number.isInteger(qty) || qty < 1 || qty > 50) return json({ error: 'توجد كمية أو بيانات منتج غير صحيحة.' }, 400);
    quantities.set(id, (quantities.get(id) || 0) + qty);
  }
  if ([...quantities.values()].some(q => q > 50)) return json({ error: 'الكمية المطلوبة أكبر من الحد المتاح.' }, 400);
  const ids = [...quantities.keys()];
  const placeholders = ids.map(() => '?').join(',');
  const selected = await env.DB.prepare(`SELECT id,name,price,stock,active FROM products WHERE id IN (${placeholders})`).bind(...ids).all();
  const byId = new Map((selected.results || []).map(p => [p.id,p]));
  let subtotal = 0;
  for (const [id, qty] of quantities) {
    const p = byId.get(id);
    if (!p || Number(p.active) !== 1) return json({ error: 'أحد المنتجات لم يعد متاحًا. حدّث السلة وحاول مجددًا.' }, 409);
    if (Number(p.stock) < qty) return json({ error: `الكمية المتاحة من «${p.name}» هي ${p.stock} فقط.` }, 409);
    subtotal += Number(p.price) * qty;
  }

  const random = new Uint8Array(4); crypto.getRandomValues(random);
  const trackingCode = [...random].map(b => b.toString(16).padStart(2,'0')).join('').toUpperCase();
  const orderId = crypto.randomUUID();
  const statements = [env.DB.prepare(`INSERT INTO orders (id,tracking_code,customer_name,phone,phone_norm,city,area,address,notes,subtotal) VALUES (?,?,?,?,?,?,?,?,?,?)`).bind(orderId,trackingCode,name,phone,phoneNorm,city,area,address,notes,subtotal)];
  for (const [id, qty] of quantities) {
    const p = byId.get(id); const unit = Number(p.price);
    statements.push(env.DB.prepare(`INSERT INTO order_items (order_id,product_id,product_name,unit_price,quantity,line_total) VALUES (?,?,?,?,?,?)`).bind(orderId,id,p.name,unit,qty,unit*qty));
    // The CHECK(stock >= 0) constraint makes the whole D1 batch roll back if stock changed concurrently.
    statements.push(env.DB.prepare(`UPDATE products SET stock = stock - ? WHERE id = ?`).bind(qty,id));
  }
  try {
    await env.DB.batch(statements);
    return json({ ok: true, order_id: orderId, tracking_code: trackingCode, total: subtotal, shipping: 'يتم تأكيده مع العميل' });
  } catch (error) {
    return json({ error: 'تعذر تسجيل الطلب؛ ربما تغير المخزون قبل إتمامه. حدّث السلة وحاول مرة أخرى.' }, 409);
  }
}
