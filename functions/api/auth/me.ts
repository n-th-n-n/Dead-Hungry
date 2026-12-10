import { auth } from "../../../lib/auth";

interface Env { JWT_SECRET: string }

export const onRequestGet: PagesFunction<Env> = ({ request, env }) => auth(env).me(request);
