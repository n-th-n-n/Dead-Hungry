// Usage: node scripts/create-user.mjs <username> <password>
// Outputs the wrangler command to insert the user into the shared forge-db D1.
// (Copied from forge — identical PBKDF2 params so the hash verifies in both apps.)
// Note: if the user already exists in forge-db, they can log into Dead-Hungry as-is;
// you only need this to add a NEW account or to seed your LOCAL D1 for dev.
import { webcrypto } from "node:crypto";

const enc = new TextEncoder();
const toHex = (buf) => Array.from(buf).map((b) => b.toString(16).padStart(2, "0")).join("");

async function hashPassword(password) {
  const salt = webcrypto.getRandomValues(new Uint8Array(16));
  const key = await webcrypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await webcrypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: 100_000 },
    key,
    256
  );
  return `${toHex(salt)}:${toHex(new Uint8Array(bits))}`;
}

const [username, password] = process.argv.slice(2);
if (!username || !password) {
  console.error("Usage: node scripts/create-user.mjs <username> <password>");
  process.exit(1);
}

const hash = await hashPassword(password);
console.log("\nAdd the user to production D1:\n");
console.log(`npx wrangler d1 execute forge-db --remote --command "INSERT INTO users (username, password_hash) VALUES ('${username.toLowerCase()}', '${hash}')"`);
console.log("\nOr seed your local D1 for dev:\n");
console.log(`npx wrangler d1 execute forge-db --local --command "INSERT INTO users (username, password_hash) VALUES ('${username.toLowerCase()}', '${hash}')"`);
