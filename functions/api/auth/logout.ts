import { auth } from "../../../lib/auth";
import type { Env } from "../constants";

export const onRequestPost: PagesFunction<Env> = ({ request, env }) => auth(env).logout(request);
