#!/usr/bin/env node
/**
 * migrate-icons.mjs
 * Reads recipes from S3, uses Claude to pick the best Iconify icon
 * for each recipe based on its name, then writes back to S3.
 *
 * Usage:
 *   cd ~/repo/dead-hungry
 *   node scripts/migrate-icons.mjs
 *
 * Requirements:
 *   npm install @aws-sdk/client-s3 @anthropic-ai/sdk
 *   export ANTHROPIC_API_KEY=your-key
 *   export DEAD_HUNGRY_BUCKET=dead-hungry-store-dev   (optional, defaults shown)
 */

import { S3Client, GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3"
import Anthropic from "@anthropic-ai/sdk"

const BUCKET = process.env.DEAD_HUNGRY_BUCKET || "dead-hungry-store-dev"
const REGION = process.env.AWS_REGION || "ca-central-1"
const KEY    = "recipes.json"

const s3     = new S3Client({ region: REGION })
const claude = new Anthropic()

const streamToString = (stream) =>
  new Promise((resolve, reject) => {
    const chunks = []
    stream.on("data",  c  => chunks.push(c))
    stream.on("end",   () => resolve(Buffer.concat(chunks).toString("utf-8")))
    stream.on("error", reject)
  })

const isOldFormat = (icon) =>
  !icon || icon.startsWith("ti-") || !icon.includes(":")

async function suggestIcon(recipeName, description = "") {
  const prompt = `You are helping pick the best icon for a recipe in a cookbook app.
Icons come from Iconify in the format "prefix:icon-name".
Good prefixes: tabler, ph (Phosphor), mdi (Material Design Icons).

Recipe name: "${recipeName}"
${description ? `Description: "${description}"` : ""}

Pick the single most fitting icon for this dish. Think about the main ingredient or what it looks like.
Examples:
- "Buttermilk Pancakes" → "tabler:egg"
- "Miso Ramen" → "tabler:soup"
- "Caesar Salad" → "tabler:salad"
- "Chocolate Cake" → "tabler:cake"
- "Margarita" → "ph:martini"
- "BBQ Ribs" → "tabler:meat"
- "Green Smoothie" → "ph:leaf"
- "Sushi" → "ph:fish"
- "Pizza" → "tabler:pizza"
- "Tacos" → "mdi:taco"
- "Coffee" → "tabler:coffee"
- "Curry" → "mdi:food-curry-leaf"
- "Bread" → "tabler:bread"
- "Steak" → "tabler:meat"
- "Pasta" → "tabler:noodles"
- "Soup" → "tabler:soup"
- "Burger" → "tabler:burger"
- "Ice Cream" → "tabler:ice-cream"
- "Cocktail" → "tabler:glass-cocktail"
- "Wine" → "tabler:bottle"
- "Beer" → "tabler:beer"
- "Tea" → "tabler:cup"
- "Breakfast" → "tabler:egg-fried"
- "Sandwich" → "tabler:sandwich"
- "Cheese" → "tabler:cheese"
- "Fish" → "ph:fish"
- "Chicken" → "tabler:drumstick"
- "Rice" → "mdi:rice"
- "Mushroom" → "tabler:mushroom"
- "Avocado" → "ph:avocado"

Reply with ONLY the icon string. No explanation, no quotes, just the icon like: tabler:pizza`

  const msg = await claude.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 32,
    messages: [{ role: "user", content: prompt }],
  })

  const icon = msg.content[0].text.trim().replace(/['"]/g, "").split("\n")[0].trim()
  return icon.includes(":") ? icon : "tabler:bowl"
}

async function main() {
  console.log(`\n☠️  Dead Hungry — Icon Migration`)
  console.log(`${"─".repeat(40)}`)
  console.log(`Bucket : ${BUCKET}`)
  console.log(`Region : ${REGION}\n`)

  let recipes
  try {
    const { Body } = await s3.send(new GetObjectCommand({ Bucket: BUCKET, Key: KEY }))
    recipes = JSON.parse(await streamToString(Body))
    console.log(`Loaded ${recipes.length} recipe(s) from S3\n`)
  } catch (err) {
    console.error("❌ Failed to load recipes:", err.message)
    process.exit(1)
  }

  const toMigrate = recipes.filter(r => isOldFormat(r.icon))
  console.log(`Found ${toMigrate.length} recipe(s) with old-format icons\n`)

  if (toMigrate.length === 0) {
    console.log("✔  Nothing to migrate — all icons are up to date!")
    process.exit(0)
  }

  const updated = [...recipes]

  for (const recipe of toMigrate) {
    process.stdout.write(`  ${recipe.title.slice(0, 28).padEnd(30)}`)
    const oldIcon = (recipe.icon || "(none)").padEnd(22)
    try {
      const newIcon = await suggestIcon(recipe.title, recipe.desc)
      const idx = updated.findIndex(r => r.id === recipe.id)
      updated[idx] = { ...updated[idx], icon: newIcon }
      console.log(`${oldIcon} → ${newIcon}`)
    } catch (err) {
      console.log(`FAILED: ${err.message}`)
    }
    await new Promise(r => setTimeout(r, 400))
  }

  console.log("\nWriting back to S3...")
  try {
    await s3.send(new PutObjectCommand({
      Bucket: BUCKET,
      Key: KEY,
      Body: JSON.stringify(updated, null, 2),
      ContentType: "application/json",
    }))
    console.log(`\n✔  Done — ${toMigrate.length} icon(s) updated\n`)
  } catch (err) {
    console.error("❌ Failed to write to S3:", err.message)
    process.exit(1)
  }
}

main()
