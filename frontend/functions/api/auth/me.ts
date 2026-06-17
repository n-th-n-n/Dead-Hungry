import { verifySession, readCookie, SESSION_COOKIE } from "../../../lib/auth";

interface Env {
  JWT_SECRET: string;
}

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const token = readCookie(request, SESSION_COOKIE);
  if (!token) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const session = await verifySession(token, env.JWT_SECRET);
  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  return Response.json({ username: session.username });
};
