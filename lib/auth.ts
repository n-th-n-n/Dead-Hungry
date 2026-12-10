import { createAuth } from "../vendor/auth-core/src";
export { d1Users, d1Attempts } from "../vendor/auth-core/src";

// Cookies are Secure on https, and not on http://localhost so `wrangler pages dev` works.
export const auth = (env: { JWT_SECRET: string }) =>
  createAuth({ cookie: "dh_session", secret: env.JWT_SECRET });
