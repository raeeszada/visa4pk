import { NextRequest, NextResponse } from "next/server";
import { COOKIE, TTL, makeToken, safeEqual } from "@/lib/adminAuth";

export const runtime = "edge";
const tries = new Map<string, { n: number; t: number }>(); // best-effort rate limit; use a shared store in production
const WINDOW = 15 * 60_000;

export async function POST(req: NextRequest) {
  const { ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_SECRET } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD || !ADMIN_SECRET || ADMIN_SECRET.length < 32)
    return NextResponse.json({ error: "Admin is not configured on the server." }, { status: 500 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  const now = Date.now();
  const rec = tries.get(ip);
  if (rec && now - rec.t < WINDOW && rec.n >= 5)
    return NextResponse.json({ error: "Too many attempts. Try again in 15 minutes." }, { status: 429 });

  let body: { email?: string; password?: string } = {};
  try { body = await req.json(); } catch { /* invalid body */ }
  const emailOk = safeEqual((body.email ?? "").trim().toLowerCase(), ADMIN_EMAIL.trim().toLowerCase());
  const passOk = safeEqual(body.password ?? "", ADMIN_PASSWORD);

  if (!(emailOk && passOk)) {
    tries.set(ip, rec && now - rec.t < WINDOW ? { n: rec.n + 1, t: rec.t } : { n: 1, t: now });
    await new Promise((r) => setTimeout(r, 700));
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }
  tries.delete(ip);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, await makeToken(ADMIN_SECRET), { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/", maxAge: TTL });
  return res;
}
