# ☠️ DEAD/HUNGRY — A Punk Rock Cookbook

A personal recipe zine app. Dark, fast, zero fluff.  
Built with React + Vite on the frontend and AWS Lambda + S3 on the backend.  
No database. No login. Just your recipes, stored as JSON in S3.

---

## Project Structure

```
dead-hungry/
├── frontend/          # React + Vite app
│   ├── src/
│   │   ├── App.jsx               # Main app
│   │   ├── constants.js          # Icons, tags, seed data
│   │   ├── styles.js             # All inline styles
│   │   └── components/
│   │       ├── RecipeForm.jsx    # Create / edit form
│   │       ├── RecipeDetail.jsx  # Recipe detail view
│   │       ├── IconPicker.jsx    # Searchable icon browser
│   │       └── TagManager.jsx    # Add / remove tags
│   ├── index.html
│   ├── vite.config.js
│   ├── .env.example
│   └── package.json
│
└── api/               # Serverless Framework backend
    ├── handler.js     # Lambda: GET + POST /recipes
    ├── serverless.yml # Infrastructure as code
    └── package.json
```

---

## Quick Start (Local — No AWS Needed)

The app works fully offline using `localStorage` until you connect S3.

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 — you'll see the yellow ⚡ LOCAL MODE banner.  
Everything works: create recipes, add tags, browse icons, save favourites.

---

## Connecting to S3 (Persistent Storage)

### Step 1 — Prerequisites

- Node.js 18+
- An AWS account
- AWS CLI installed and configured:

```bash
aws configure
# Enter your AWS Access Key ID, Secret, and preferred region
```

### Step 2 — Deploy the API

```bash
cd api
npm install
npm run deploy
```

Serverless will create:
- Two Lambda functions (`GET /recipes` and `POST /recipes`)
- An API Gateway HTTP endpoint
- An S3 bucket named `dead-hungry-recipes-dev`

At the end you'll see output like:

```
✔ Service deployed to stack dead-hungry-api-dev

endpoints:
  GET  - https://abc123xyz.execute-api.us-east-1.amazonaws.com/recipes
  POST - https://abc123xyz.execute-api.us-east-1.amazonaws.com/recipes
```

Copy that base URL: `https://abc123xyz.execute-api.us-east-1.amazonaws.com`

### Step 3 — Wire up the frontend

```bash
cd ../frontend
cp .env.example .env
```

Edit `.env`:

```
VITE_API_URL=https://abc123xyz.execute-api.us-east-1.amazonaws.com
```

Restart the dev server:

```bash
npm run dev
```

The yellow banner disappears. Every recipe save now syncs to S3. ✔

---

## Deploying to Production

### API (separate prod stack)

```bash
cd api
npm run deploy:prod
# Creates dead-hungry-recipes-prod bucket, separate stack
```

### Frontend

Build the static site:

```bash
cd frontend
npm run build
# Output in frontend/dist/
```

Host `dist/` anywhere static files are served:
- **Netlify**: drag and drop the `dist/` folder at netlify.com
- **Vercel**: `npx vercel` from the `frontend/` directory
- **S3 + CloudFront**: upload `dist/` to a public S3 bucket with static hosting enabled

For Netlify/Vercel, set the environment variable `VITE_API_URL` in their dashboard.

---

## How Storage Works

```
Browser  ──→  GET /recipes   ──→  Lambda reads  recipes.json  ──→  S3
Browser  ──→  POST /recipes  ──→  Lambda writes recipes.json  ──→  S3
```

The entire cookbook is one JSON file in S3.  
The frontend sends the full array on every save — no incremental patches, no conflicts.  
Favourites and tags live in `localStorage` (device-local, no need to sync).

**Cost for personal use:** effectively $0/month.  
Lambda free tier: 1M requests/month. S3: fractions of a cent for a small JSON file.

---

## Features

- **Multi-tag system** — apply as many tags as you want per recipe; create and delete custom tags
- **Searchable icon browser** — 200+ Tabler icons across 6 categories, searchable by name
- **Persistent storage** — S3 via Lambda, with localStorage fallback
- **Sync status bar** — shows SAVING / SAVED / ERROR / LOCAL MODE
- **My Recipes tab** — view, edit, and delete your personal recipes
- **Saved / Favourites** — heart any recipe to save it locally
- **Offline-first** — every save writes to localStorage too, so you never lose data

---

## Tearing Down AWS Resources

```bash
cd api
npm run remove
```

This removes the Lambda functions and API Gateway.  
**The S3 bucket is retained** to protect your data.  
Delete it manually in the AWS console if you want it gone entirely.

---

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, Vite 5 |
| Styling | Inline JS styles (no CSS files) |
| Icons | Tabler Icons (webfont) |
| Fonts | Bebas Neue, Special Elite, Barlow Condensed |
| Backend | AWS Lambda (Node 20) |
| Storage | AWS S3 (single JSON file) |
| Infrastructure | Serverless Framework v3 |
| Local fallback | localStorage |
