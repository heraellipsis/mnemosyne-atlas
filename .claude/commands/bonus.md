---
description: Optional Phase 4. Take the local prototype live — GitHub + Supabase + Cloudflare Pages.
---

# /bonus — Phase 4 (optional)

Run this if there's time in class, OR after class at home. Each section is self-contained — they can stop anywhere.

## Section A: GitHub (5–10 min)

1. Check: do they have a GitHub account?
   - **No** → walk them through signup at https://github.com/signup. ⚠️ Pause here while they confirm email.
   - **Yes** → continue.
2. Install `gh` CLI if missing (`brew install gh` / `winget install GitHub.cli`).
3. `gh auth login` → walk through the device-code flow.
4. `git init && git add . && git commit -m "feat: initial prototype"`
5. `gh repo create <project-slug> --public --source=. --push`
6. Confirm the repo URL works. Save it to memory.

## Section B: Supabase (10–15 min) — only if they need a real DB

ℹ️ Skip this section if they're happy with `mockData.js`.

1. Sign up at https://supabase.com (free tier). ⚠️ Pause for confirmation.
2. Create a new project. Save URL + anon key.
3. Use the Supabase MCP to:
   - `apply_migration` for the schema derived from `mockData.js`
   - `generate_typescript_types`
4. Wire `@supabase/supabase-js` into the app. Replace mock data calls.
5. Test: data loads from Supabase on the local dev server.

Reference: `supabase:supabase` skill for any auth/RLS/SSR patterns.

## Section C: Cloudflare Pages (10 min)

1. Sign up at https://dash.cloudflare.com/sign-up. ⚠️ Pause.
2. Install Wrangler: `npm install -g wrangler`
3. `wrangler login` → browser flow.
4. Build: `npm run build`
5. Deploy: `wrangler pages deploy dist --project-name=<project-slug>`
6. Print the live URL. Tell them to open it on their phone — first real deploy!

## Closing

> ⚠️ **You shipped.** Type **`/end`** to draft your launch post.
