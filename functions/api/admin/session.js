import { json, isAdmin } from '../../_lib.js';
export async function onRequestGet({request,env}){return json({authenticated:await isAdmin(request,env.SESSION_SECRET)});}
