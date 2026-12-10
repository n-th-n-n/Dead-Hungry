// Dead-Hungry auth: auth-core's shared login routes (the auth-core submodule), with
// Dead-Hungry's own cookie name and secret. auth-core keeps the hashing and tokens identical
// to the other apps on the shared forge-db `users` table, so the same account logs in here.

import { createAuth } from "../vendor/auth-core/src";

export { d1Users, d1Attempts } from "../vendor/auth-core/src";

// Cookies are Secure on https, and not on http://localhost so `wrangler pages dev` works.
export const auth = (env: { JWT_SECRET: string }) =>
  createAuth({ cookie: "dh_session", secret: env.JWT_SECRET });
