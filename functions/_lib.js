export function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extraHeaders } });
}

export async function readJson(request) {
  try { return await request.json(); } catch { return null; }
}

export function phoneDigits(value) { return String(value || '').replace(/\D/g, ''); }

function bytesToBase64Url(bytes) {
  let binary = ''; for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}
function base64UrlToBytes(value) {
  const padded = value.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - value.length % 4) % 4);
  const binary = atob(padded); return Uint8Array.from(binary, c => c.charCodeAt(0));
}
async function sign(value, secret) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return bytesToBase64Url(new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(value))));
}

export async function createAdminCookie(secret) {
  const expires = Math.floor(Date.now() / 1000) + 12 * 60 * 60;
  const payload = `admin.${expires}`;
  const signature = await sign(payload, secret);
  const token = `${payload}.${signature}`;
  return `noqta_admin=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=43200`;
}

export async function isAdmin(request, secret) {
  if (!secret) return false;
  const cookie = request.headers.get('Cookie') || '';
  const match = cookie.split(';').map(v => v.trim()).find(v => v.startsWith('noqta_admin='));
  if (!match) return false;
  const token = match.slice('noqta_admin='.length);
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== 'admin') return false;
  const expires = Number(parts[1]);
  if (!Number.isFinite(expires) || expires < Math.floor(Date.now() / 1000)) return false;
  const expected = await sign(`${parts[0]}.${parts[1]}`, secret);
  if (expected.length !== parts[2].length) return false;
  let diff = 0; for (let i=0;i<expected.length;i++) diff |= expected.charCodeAt(i) ^ parts[2].charCodeAt(i);
  return diff === 0;
}

export function adminRequired(request, env) { return isAdmin(request, env.SESSION_SECRET); }
