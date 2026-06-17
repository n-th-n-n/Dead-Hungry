// Dead-Hungry auth — thin adapter over the shared auth-core submodule.
// The crypto (PBKDF2 password hashing + HS256 JWT) lives in auth-core so it stays
// byte-identical to forge against the shared D1 `users` table — an account created
// in one app logs into the other. This file owns only Dead-Hungry-specific glue:
// the cookie name and the cookie/Request helpers (Pages Functions have no NextResponse).

export {
  hashPassword,
  verifyPassword,
  signSession,
  verifySession,
  SESSION_EXPIRES_SEC,
} from "../vendor/auth-core/src";

import { SESSION_EXPIRES_SEC } from "../vendor/auth-core/src";

export const SESSION_COOKIE = "dh_session";

// ── Cookie helpers (no NextResponse in Pages Functions) ──────────────────────────

// `secure` is skipped on http://localhost so `wrangler pages dev` can set the cookie.
export function sessionCookieHeader(token: string, secure: boolean): string {
  const flags = ["HttpOnly", "SameSite=Lax", "Path=/", `Max-Age=${SESSION_EXPIRES_SEC}`];
  if (secure) flags.splice(1, 0, "Secure");
  return `${SESSION_COOKIE}=${token}; ${flags.join("; ")}`;
}

export function clearCookieHeader(secure: boolean): string {
  const flags = ["HttpOnly", "SameSite=Lax", "Path=/", "Max-Age=0"];
  if (secure) flags.splice(1, 0, "Secure");
  return `${SESSION_COOKIE}=; ${flags.join("; ")}`;
}

export function readCookie(request: Request, name: string): string | null {
  const header = request.headers.get("Cookie") || "";
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    if (part.slice(0, idx).trim() === name) return part.slice(idx + 1).trim();
  }
  return null;
}

export function isSecureRequest(request: Request): boolean {
  return new URL(request.url).protocol === "https:";
}
