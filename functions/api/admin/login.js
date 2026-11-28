import { json, readJson, createAdminCookie } from '../../_lib.js';
export async function onRequestPost({request,env}){
  if(!env.ADMIN_PASSWORD||!env.SESSION_SECRET||String(env.SESSION_SECRET).length<32) return json({error:'إعدادات الإدارة ناقصة. اضبط ADMIN_PASSWORD و SESSION_SECRET (32 حرفًا على الأقل).'},503);
  const body=await readJson(request);const password=String(body?.password||'');
  if(password.length<1||password!==env.ADMIN_PASSWORD) return json({error:'كلمة المرور غير صحيحة.'},401);
  return json({ok:true},200,{'Set-Cookie':await createAdminCookie(env.SESSION_SECRET)});
}
