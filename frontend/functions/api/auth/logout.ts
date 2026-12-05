import { auth } from "../../../lib/auth";

interface Env { JWT_SECRET: string }

export const onRequestPost: PagesFunction<Env> = ({ request, env }) => auth(env).logout(request);
