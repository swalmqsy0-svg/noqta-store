import { json } from '../_lib.js';
export async function onRequestGet({ env }) {
  if (!env.DB) return json({ error: 'قاعدة بيانات المتجر غير مربوطة.' }, 503);
  try {
    const result = await env.DB.prepare('SELECT id,slug,name,short_desc,description,details,usage,price,stock,image,category,active FROM products WHERE active=1 ORDER BY created_at, rowid').all();
    return json({ products: result.results || [] });
  } catch (error) { return json({ error: 'تعذر تحميل المنتجات.' }, 500); }
}
