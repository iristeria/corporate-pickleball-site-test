import { cookies } from "next/headers";
import crypto from "crypto";

export const COOKIE = "corp_event_access";
const secret = () => process.env.SITE_COOKIE_SECRET || "TEMPORARY-ONLY-CHANGE-BEFORE-PUBLIC-USE";
export function sign(value: string) {
  return crypto.createHmac("sha256", secret()).update(value).digest("hex");
}
export async function hasAccess() {
  const jar = await cookies();
  const v = jar.get(COOKIE)?.value || "";
  const [stamp, mac] = v.split(".");
  if (!stamp || !mac || !/^\d+$/.test(stamp)) return false;
  const expected = sign(stamp);
  const a = Buffer.from(mac);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  const age = Date.now() - Number(stamp);
  return age >= 0 && age < 7 * 24 * 60 * 60 * 1000;
}
