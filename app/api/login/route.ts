import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { COOKIE, sign } from "@/lib/auth";

export async function POST(req: NextRequest) {
  let body: { password?: unknown };
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  const expected = process.env.SITE_PASSWORD || "pickleball123";
  if (typeof body.password !== "string") return NextResponse.json({ ok: false }, { status: 401 });
  const a = crypto.createHash("sha256").update(body.password).digest();
  const b = crypto.createHash("sha256").update(expected).digest();
  if (!crypto.timingSafeEqual(a, b)) return NextResponse.json({ ok: false }, { status: 401 });
  const stamp = String(Date.now());
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, stamp + "." + sign(stamp), {
    httpOnly: true, secure: process.env.NODE_ENV === "production",
    sameSite: "lax", path: "/", maxAge: 7 * 24 * 60 * 60
  });
  return res;
}
