import { auth } from "../../lib/auth";
import { IMAGE_EXT, MAX_UPLOAD_BYTES, type Env } from "./constants";

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!(await auth(env).session(request)))
    return auth(env).unauthorized();


  const contentType = (request.headers.get("Content-Type") || "").split(";")[0].trim().toLowerCase();
  const ext = IMAGE_EXT[contentType];
  if (!ext)
    return Response.json({ error: "Unsupported image type (use JPEG, PNG, WebP, or GIF)" }, { status: 415 });


  const body = await request.arrayBuffer();
  if (body.byteLength === 0)
    return Response.json({ error: "Empty file" }, { status: 400 });

  if (body.byteLength > MAX_UPLOAD_BYTES)
    return Response.json({ error: "Image too large (max 5 MB)" }, { status: 413 });


  const key = `recipes/${crypto.randomUUID()}.${ext}`;
  await env.IMAGES.put(key, body, {
    httpMetadata: { contentType, cacheControl: "public, max-age=31536000, immutable" },
  });

  const base = (env.IMAGES_BASE_URL || "").replace(/\/$/, "");
  return Response.json({ url: `${base}/${key}`, key });
};
function R2(recipe: any, photos: any) {
  throw new Error("Function not implemented.")
}

