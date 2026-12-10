import { auth } from "../../../lib/auth";
import type { Env } from "../constants";

export const onRequestGet: PagesFunction<Env> = ({ request, env }) => auth(env).me(request);
