# ☠️ DEAD/HUNGRY: A Punk Rock Cookbook

A personal recipe zine. Anyone can read the cookbook; only the owner, logged in, can add,
edit or delete recipes.

Live at **https://dead-hungry.nathansachs.dev** (also `dead-hungry.pages.dev`).

## How it's built

| Layer | Tech |
|---|---|
| Frontend | React 18 + Vite, inline JS styles, Bebas Neue / Special Elite / Barlow Condensed |
| Icons | Iconify (searched and drawn through `api.iconify.design`) |
| API | Cloudflare Pages Functions (`functions/`) |
| Recipes + logins | Cloudflare D1, the shared `forge-db` database (`recipes` and `users` tables) |
| Photos | Cloudflare R2 bucket `dead-hungry-images`, served from `img.dead-hungry.nathansachs.dev` |
| Auth | `auth-core` (git submodule): PBKDF2 passwords and HS256 session tokens, shared with forge |

`forge-db` is shared with the owner's other apps (forge, slowsta, and Deadair's logins). Its
schema and migrations live in the separate `deadair-platform` repo (`db/`), not here, and users are
created there too. One account logs into every app.

```
Dead-Hungry/
├── src/                    React app (app.jsx, components/, constants.js, styles.js)
├── functions/api/          Pages Functions: Cloudflare routes /api/* from this folder
│   ├── recipes.ts          GET (public) / POST (owner) the whole recipe list
│   ├── upload.ts           POST a photo to R2 (owner)
│   └── auth/               login, logout, me
├── lib/auth.ts             auth-core's login routes with the dh_session cookie
├── vendor/auth-core/       submodule: github.com/n-th-n-n/auth-core
└── wrangler.toml           Pages project "dead-hungry" and its D1 / R2 bindings
```

## How saving works

The cookbook is saved as a whole: every save sends the full list, and the server replaces the
`recipes` table in one transaction. To make that safe:

- `GET /api/recipes` returns the list and its current version in the `X-Recipes-Version` header.
- `POST /api/recipes` must send that version back. If the cookbook changed since the page
  loaded it (another tab or device saved), the save is refused with `409` and the page reloads
  the latest list instead of overwriting it.
- Saves without a version, with an empty list, or with a recipe missing a unique numeric `id`
  are refused.
- The page keeps editing switched off until the list has loaded, so a failed load can't lead
  to a save that wipes the cookbook.

## Running it locally

Needs Node 22+. Clone with the submodule: `git clone --recurse-submodules …`.

```bash
npm install
npm run dev        # UI only, at http://localhost:5173 (the /api routes won't answer)
```

To run the API too, use wrangler's local mode, which gives the functions a local, empty D1 and
R2 (never the production ones):

1. Create the local tables from the `deadair-platform` migrations:
   ```bash
   npx wrangler d1 execute forge-db --local --file=../deadair-platform/db/migrations/0001_users.sql
   npx wrangler d1 execute forge-db --local --file=../deadair-platform/db/migrations/0002_recipes.sql
   ```
2. Copy `.dev.vars.example` to `.dev.vars` and set `JWT_SECRET` to any long random string.
3. `npm run dev:cf` builds the app and serves it with the functions at http://localhost:8788.

Local state lives in `.wrangler/` (gitignored); delete it to start over.

## Deploying

```bash
npm run deploy     # builds, then wrangler pages deploy to the "dead-hungry" project
```

This uploads the build straight from your machine, always to production (`--branch=main`), whatever
branch is checked out. So deploy from an up-to-date `main`. Production needs the `JWT_SECRET` secret set on the Pages project
(the same value as forge's), and the R2 bucket connected to its `img.` domain.
