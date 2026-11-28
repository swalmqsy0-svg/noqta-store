import { json, readJson, phoneDigits } from '../_lib.js';
export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ error: 'خدمة تتبع الطلب غير مفعّلة بعد.' }, 503);
  const body=await readJson(request); const code=String(body?.tracking_code||'').trim().toUpperCase(); const phone=phoneDigits(body?.phone);
  if(!/^[A-F0-9]{8}$/.test(code)||phone.length<8) return json({error:'أدخل رقم تتبع صحيحًا ورقم الهاتف المستخدم في الطلب.'},400);
  const order=await env.DB.prepare('SELECT id,tracking_code,customer_name,phone,city,status,subtotal AS total,created_at FROM orders WHERE tracking_code=? AND phone_norm=?').bind(code,phone).first();
  if(!order) return json({error:'لم نعثر على طلب بهذه البيانات. تحقق من رقم التتبع والهاتف.'},404);
  const items=await env.DB.prepare('SELECT product_name,quantity,unit_price,line_total FROM order_items WHERE order_id=?').bind(order.id).all();
  return json({order:{...order,items:items.results||[]}});
}
