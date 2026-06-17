// /api/recipes — recipe storage backed by the shared forge-db D1.
//   GET  : public. Returns the full recipe list (anyone can read the cookbook).
//   POST : login-gated. Replaces the whole list (mirrors the client's save model).
// Replaces the old unauthenticated AWS S3 recipes API.

import { verifySession, readCookie, SESSION_COOKIE } from "../../lib/auth";

interface Env {
  DB: D1Database;
  JWT_SECRET: string;
}

export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  const { results } = await env.DB
    .prepare("SELECT data FROM recipes ORDER BY position, id")
    .all<{ data: string }>();
  const recipes = (results ?? []).map((row) => JSON.parse(row.data));
  return Response.json(recipes);
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const token = readCookie(request, SESSION_COOKIE);
  const session = token ? await verifySession(token, env.JWT_SECRET) : null;
  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  let recipes: unknown;
  try {
    recipes = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }
  if (!Array.isArray(recipes)) {
    return Response.json({ error: "Expected an array of recipes" }, { status: 400 });
  }

  // Replace the table contents atomically: clear, then re-insert in order.
  const insert = env.DB.prepare("INSERT INTO recipes (id, data, position) VALUES (?1, ?2, ?3)");
  const stmts: D1PreparedStatement[] = [env.DB.prepare("DELETE FROM recipes")];
  recipes.forEach((r: any, i) => {
    const id = Number(r?.id);
    if (!Number.isFinite(id)) return; // skip malformed entries rather than fail the batch
    stmts.push(insert.bind(id, JSON.stringify(r), i));
  });

  await env.DB.batch(stmts);
  return Response.json({ ok: true, count: stmts.length - 1 });
};
