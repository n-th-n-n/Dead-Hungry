import { auth, d1Users } from "../../../lib/auth";

interface Env { DB: D1Database; JWT_SECRET: string }

export const onRequestPost: PagesFunction<Env> = ({ request, env }) =>
  auth(env).login(request, d1Users(env.DB));
