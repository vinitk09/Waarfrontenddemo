import "server-only";
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { redirect } from "next/navigation";

// Admin access is configured entirely through environment variables:
//   ADMIN_USERNAME         – admin login name
//   ADMIN_PASSWORD_HASH    – output of `npm run admin:hash -- "<password>"`
//   ADMIN_SESSION_SECRET   – random string of at least 32 characters
// Changing ADMIN_SESSION_SECRET signs every admin out.
export const adminCookie = "waarr_admin";
const SESSION_MS = 8 * 3600000;

export function adminConfigured() {
  const { ADMIN_USERNAME, ADMIN_PASSWORD_HASH, ADMIN_SESSION_SECRET } = process.env;
  return Boolean(ADMIN_USERNAME && /^scrypt:[a-f0-9]{32}:[a-f0-9]{128}$/.test(ADMIN_PASSWORD_HASH ?? "") && (ADMIN_SESSION_SECRET?.length ?? 0) >= 32);
}

const sign = value => createHmac("sha256", process.env.ADMIN_SESSION_SECRET).update(value).digest("hex");

function safeEqual(a, b) {
  const left = Buffer.from(a), right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function checkAdminCredentials(username, password) {
  if (!adminConfigured() || typeof username !== "string" || typeof password !== "string" || password.length > 256) return false;
  const [, salt, expected] = process.env.ADMIN_PASSWORD_HASH.split(":");
  const candidate = scryptSync(password, salt, 64).toString("hex");
  // Evaluate both comparisons so timing does not reveal which one failed.
  const passwordOk = safeEqual(candidate, expected);
  const userOk = safeEqual(username.trim(), process.env.ADMIN_USERNAME);
  return passwordOk && userOk;
}

export async function startAdminSession() {
  const expires = Date.now() + SESSION_MS;
  const nonce = randomBytes(16).toString("hex");
  const value = `${expires}.${nonce}`;
  (await cookies()).set(adminCookie, `${value}.${sign(value)}`, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: SESSION_MS / 1000,
  });
}

export async function endAdminSession() {
  (await cookies()).delete(adminCookie);
}

export async function isAdmin() {
  // Read the cookie first so admin pages always render per request (never prerendered
  // with the build machine's environment), even when admin access is not configured.
  const token = (await cookies()).get(adminCookie)?.value ?? "";
  // Session expiry must use the current request's time, never a prerender.
  await connection();
  if (!adminConfigured()) return false;
  const match = token.match(/^(\d+)\.([a-f0-9]{32})\.([a-f0-9]{64})$/);
  if (!match || Number(match[1]) < Date.now()) return false;
  return safeEqual(sign(`${match[1]}.${match[2]}`), match[3]);
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
