import { S3Client, GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3"

const s3 = new S3Client({})
const BUCKET = process.env.BUCKET_NAME
const KEY = "recipes.json"

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
}

const respond = (statusCode, body) => ({
  statusCode,
  headers: { "Content-Type": "application/json", ...cors },
  body: JSON.stringify(body),
})

const streamToString = (stream) =>
  new Promise((resolve, reject) => {
    const chunks = []
    stream.on("data", (chunk) => chunks.push(chunk))
    stream.on("end", () => resolve(Buffer.concat(chunks).toString("utf-8")))
    stream.on("error", reject)
  })

const isLocal = (event) => {
  const origin = event.headers?.origin || event.headers?.Origin || ""
  const referer = event.headers?.referer || event.headers?.Referer || ""
  return (
    origin.startsWith("http://localhost") ||
    origin.startsWith("http://127.0.0.1") ||
    origin.startsWith("http://192.168.") ||
    referer.startsWith("http://localhost") ||
    referer.startsWith("http://127.0.0.1") ||
    referer.startsWith("http://192.168.")
  )
}

// GET — open to everyone, just reads
export const getRecipes = async () => {
  try {
    const { Body } = await s3.send(new GetObjectCommand({ Bucket: BUCKET, Key: KEY }))
    const raw = await streamToString(Body)
    return respond(200, JSON.parse(raw))
  } catch (err) {
    if (err.name === "NoSuchKey") return respond(200, [])
    console.error("GET error:", err)
    return respond(500, { error: "Failed to load recipes" })
  }
}

// POST — local only
export const saveRecipes = async (event) => {
  if (!isLocal(event)) {
    return respond(403, { error: "Writes are only allowed from local development" })
  }
  try {
    let recipes
    try { recipes = JSON.parse(event.body) } catch { return respond(400, { error: "Invalid JSON" }) }
    if (!Array.isArray(recipes)) return respond(400, { error: "Body must be an array" })
    await s3.send(new PutObjectCommand({
      Bucket: BUCKET, Key: KEY,
      Body: JSON.stringify(recipes, null, 2),
      ContentType: "application/json",
    }))
    return respond(200, { ok: true, count: recipes.length })
  } catch (err) {
    console.error("POST error:", err)
    return respond(500, { error: "Failed to save recipes" })
  }
}
