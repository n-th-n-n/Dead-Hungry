// POST /api/upload — login-gated image upload to R2 (recipe photos).
// Send the raw image file as the request body with its Content-Type header.
// Returns { url } pointing at the public bucket domain (IMAGES_BASE_URL).

import { verifySession, readCookie, SESSION_COOKIE } from "../../lib/auth";

interface Env {
  IMAGES: R2Bucket;
  JWT_SECRET: string;
  IMAGES_BASE_URL: string;
}

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB
const EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  // Auth: only a logged-in owner can upload.
  const token = readCookie(request, SESSION_COOKIE);
  const session = token ? await verifySession(token, env.JWT_SECRET) : null;
  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const contentType = (request.headers.get("Content-Type") || "").split(";")[0].trim().toLowerCase();
  const ext = EXT[contentType];
  if (!ext) {
    return Response.json({ error: "Unsupported image type (use JPEG, PNG, WebP, or GIF)" }, { status: 415 });
  }

  const body = await request.arrayBuffer();
  if (body.byteLength === 0) {
    return Response.json({ error: "Empty file" }, { status: 400 });
  }
  if (body.byteLength > MAX_BYTES) {
    return Response.json({ error: "Image too large (max 5 MB)" }, { status: 413 });
  }

  const key = `recipes/${crypto.randomUUID()}.${ext}`;
  await env.IMAGES.put(key, body, {
    httpMetadata: { contentType, cacheControl: "public, max-age=31536000, immutable" },
  });

  const base = (env.IMAGES_BASE_URL || "").replace(/\/$/, "");
  return Response.json({ url: `${base}/${key}`, key });
};
