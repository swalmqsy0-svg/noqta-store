import { json, readJson, adminRequired } from '../../_lib.js';
const allowed=new Set(['جديد','قيد التأكيد','قيد التجهيز','تم الشحن','مكتمل','ملغي']);
export async function onRequestPatch({request,env}){
  if(!await adminRequired(request,env)) return json({error:'غير مصرح. سجل الدخول مجددًا.'},401);
  if(!env.DB) return json({error:'قاعدة البيانات غير مربوطة.'},503);
  const body=await readJson(request);const id=String(body?.id||'');const status=String(body?.status||'');
  if(!id||!allowed.has(status)) return json({error:'حالة الطلب غير صالحة.'},400);
  const order=await env.DB.prepare('SELECT id,status FROM orders WHERE id=?').bind(id).first();
  if(!order) return json({error:'الطلب غير موجود.'},404);
  if(order.status==='ملغي' && status!=='ملغي') return json({error:'لا يمكن إعادة فتح طلب ملغي تلقائيًا. أنشئ طلبًا جديدًا للعميل.'},409);
  if(order.status!=='ملغي' && status==='ملغي'){
    const items=await env.DB.prepare('SELECT product_id,quantity FROM order_items WHERE order_id=?').bind(id).all();
    const statements=(items.results||[]).map(i=>env.DB.prepare('UPDATE products SET stock=stock+? WHERE id=?').bind(i.quantity,i.product_id));
    statements.push(env.DB.prepare('UPDATE orders SET status=? WHERE id=?').bind(status,id));
    await env.DB.batch(statements);
  } else {
    await env.DB.prepare('UPDATE orders SET status=? WHERE id=?').bind(status,id).run();
  }
  return json({ok:true});
}
