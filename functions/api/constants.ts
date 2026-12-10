export interface Env {
  DB: D1Database;
  IMAGES: R2Bucket;
  JWT_SECRET: string;
  IMAGES_BASE_URL: string;
}

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

export const IMAGE_EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};
