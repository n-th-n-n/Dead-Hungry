import {
  verifyPassword,
  signSession,
  sessionCookieHeader,
  isSecureRequest,
} from "../../../lib/auth";

interface Env {
  DB: D1Database;
  JWT_SECRET: string;
}

type User = { id: number; username: string; password_hash: string };

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let body: { username?: string; password?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { username, password } = body;
  if (!username || !password) {
    return Response.json({ error: "Username and password required" }, { status: 400 });
  }

  try {
    const user = await env.DB.prepare(
      "SELECT id, username, password_hash FROM users WHERE username = ?1"
    )
      .bind(username.trim().toLowerCase())
      .first<User>();

    if (!user || !(await verifyPassword(password, user.password_hash))) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const token = await signSession(user.id, user.username, env.JWT_SECRET);
    return Response.json(
      { ok: true, username: user.username },
      { headers: { "Set-Cookie": sessionCookieHeader(token, isSecureRequest(request)) } }
    );
  } catch (err) {
    return Response.json({ error: (err as Error).message }, { status: 500 });
  }
};
