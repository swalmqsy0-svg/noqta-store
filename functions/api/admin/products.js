import { json, readJson, adminRequired } from '../../_lib.js';
export async function onRequestPatch({request,env}){
  if(!await adminRequired(request,env)) return json({error:'غير مصرح. سجل الدخول مجددًا.'},401);
  if(!env.DB) return json({error:'قاعدة البيانات غير مربوطة.'},503);
  const body=await readJson(request);const id=String(body?.id||'');const price=Number(body?.price),stock=Number(body?.stock),active=Number(body?.active);
  if(!/^[a-z0-9-]{3,64}$/.test(id)||!Number.isFinite(price)||price<0||price>100000||!Number.isInteger(stock)||stock<0||stock>100000||![0,1].includes(active)) return json({error:'تحقق من السعر والمخزون وحالة المنتج.'},400);
  const result=await env.DB.prepare('UPDATE products SET price=?,stock=?,active=? WHERE id=?').bind(price,stock,active,id).run();
  if(!result.meta?.changes) return json({error:'المنتج غير موجود.'},404);
  return json({ok:true});
}
