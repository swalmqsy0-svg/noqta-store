import { json, adminRequired } from '../../_lib.js';
export async function onRequestGet({request,env}){
  if(!await adminRequired(request,env)) return json({error:'انتهت الجلسة. سجل الدخول مجددًا.'},401);
  if(!env.DB) return json({error:'قاعدة البيانات غير مربوطة.'},503);
  const [products,orders]=await Promise.all([
    env.DB.prepare('SELECT id,slug,name,price,stock,image,active,category FROM products ORDER BY created_at,rowid').all(),
    env.DB.prepare("SELECT id,tracking_code,customer_name,phone,city,area,address,notes,status,subtotal AS total,created_at,(SELECT group_concat(product_name || ' × ' || quantity, '، ') FROM order_items WHERE order_id=orders.id) AS items_text FROM orders ORDER BY datetime(created_at) DESC LIMIT 300").all()
  ]);
  return json({products:products.results||[],orders:orders.results||[]});
}
