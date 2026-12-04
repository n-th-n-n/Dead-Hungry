// /api/recipes — recipe storage backed by the shared forge-db D1.
//   GET  : public. Returns the full recipe list (anyone can read the cookbook), plus the
//          list's current version in the X-Recipes-Version header.
//   POST : login-gated. Replaces the whole list (mirrors the client's save model).
//
// Because a save replaces everything, it must start from the list as it is now. The client
// sends back the version it loaded (X-Recipes-Version); if the cookbook has changed since
// (another tab or device saved), the save is refused with 409 instead of overwriting it.
// A save with no version, an empty list or any malformed recipe is refused too, so a page
// that failed to load can never wipe the cookbook.

import { verifySession, readCookie, SESSION_COOKIE } from "../../lib/auth";

interface Env {
  DB: D1Database;
  JWT_SECRET: string;
}

type Row = { id: number; data: string; position: number };

const VERSION_HEADER = "X-Recipes-Version";

async function currentRows(db: D1Database): Promise<Row[]> {
  const { results } = await db
    .prepare("SELECT id, data, position FROM recipes ORDER BY position, id")
    .all<Row>();
  return results ?? [];
}

// A fingerprint of the stored list: changes whenever any recipe, or the order, changes.
async function versionOf(rows: Row[]): Promise<string> {
  const text = JSON.stringify(rows.map((r) => [r.id, r.position, r.data]));
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 32);
}

export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  const rows = await currentRows(env.DB);
  return Response.json(rows.map((row) => JSON.parse(row.data)), {
    headers: { [VERSION_HEADER]: await versionOf(rows), "Cache-Control": "no-store" },
  });
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const token = readCookie(request, SESSION_COOKIE);
  const session = token ? await verifySession(token, env.JWT_SECRET) : null;
  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const loadedVersion = request.headers.get(VERSION_HEADER);
  if (!loadedVersion) {
    return Response.json({ error: `Missing ${VERSION_HEADER}: load the cookbook before saving` }, { status: 428 });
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
  if (recipes.length === 0) {
    return Response.json({ error: "Refusing to save an empty cookbook" }, { status: 400 });
  }
  const ids = recipes.map((r: any) => Number(r?.id));
  if (ids.some((id) => !Number.isInteger(id))) {
    return Response.json({ error: "Every recipe needs a numeric id" }, { status: 400 });
  }
  if (new Set(ids).size !== ids.length) {
    return Response.json({ error: "Recipe ids must be unique" }, { status: 400 });
  }

  const rows = await currentRows(env.DB);
  if ((await versionOf(rows)) !== loadedVersion) {
    return Response.json(
      { error: "The cookbook changed since this page loaded it. Reload and make the change again." },
      { status: 409 }
    );
  }

  // Replace the table contents atomically (a D1 batch is one transaction): clear, then
  // re-insert in order.
  const insert = env.DB.prepare("INSERT INTO recipes (id, data, position) VALUES (?1, ?2, ?3)");
  const newRows: Row[] = recipes.map((r: any, i) => ({ id: ids[i], data: JSON.stringify(r), position: i }));
  await env.DB.batch([
    env.DB.prepare("DELETE FROM recipes"),
    ...newRows.map((row) => insert.bind(row.id, row.data, row.position)),
  ]);

  // Two saves landing at the same moment could both pass the version check above; the later
  // one wins. That needs two of your own tabs saving within milliseconds, so it's accepted.
  return Response.json(
    { ok: true, count: newRows.length },
    { headers: { [VERSION_HEADER]: await versionOf(newRows) } }
  );
};
