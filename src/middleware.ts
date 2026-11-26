import { NextRequest, NextResponse } from "next/server";
import { COOKIE, verifyToken } from "@/lib/adminAuth";

export async function middleware(req: NextRequest) {
  const isLogin = req.nextUrl.pathname === "/admin/login";
  const secret = process.env.ADMIN_SECRET ?? "";
  const ok = secret.length >= 32 && (await verifyToken(req.cookies.get(COOKIE)?.value, secret));

  let res: NextResponse;
  if (!ok && !isLogin) res = NextResponse.rewrite(new URL("/not-found-admin", req.url), { status: 404 }); // hide that /admin exists
  else if (ok && isLogin) res = NextResponse.redirect(new URL("/admin", req.url));
  else res = NextResponse.next();

  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("X-Frame-Options", "DENY");
  res.headers.set("Cache-Control", "no-store");
  return res;
}
export const config = { matcher: ["/admin/:path*"] };
