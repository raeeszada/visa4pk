// Runs on the server/edge only. Signed, expiring session token for the single admin.
export const COOKIE = "vp_admin";
export const TTL = 30 * 60; // seconds
const enc = new TextEncoder();

async function hmac(msg: string, secret: string) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(msg));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
export function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
export async function makeToken(secret: string) {
  const exp = Math.floor(Date.now() / 1000) + TTL;
  return `${exp}.${await hmac(String(exp), secret)}`;
}
export async function verifyToken(token: string | undefined, secret: string) {
  if (!token) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || Number(exp) < Date.now() / 1000) return false;
  return safeEqual(sig, await hmac(exp, secret));
}
