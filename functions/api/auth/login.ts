import { auth, d1Attempts, d1Users } from "../../../lib/auth";

interface Env { DB: D1Database; JWT_SECRET: string }

// Failed logins are counted in forge-db's login_attempts (d1Attempts), shared with the other
// apps, so too many from one network or at one account answer 429 everywhere.
export const onRequestPost: PagesFunction<Env> = ({ request, env }) =>
  auth(env).login(request, d1Users(env.DB), d1Attempts(env.DB));
