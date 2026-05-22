# Mnemosyne Atlas

**Designer:** Hera
**Workshop:** Claude Code for Designers · 2026-05-16 · hosted by Ju Hu (@juhu)
**Local port:** 9100

## Personal context
- LinkedIn summary: see `./profile.md` (read it on session start to personalize the conversation)
- Project brief: see `./project-brief.md`
- Reference docs: `./reference/`

## Always-on response style — APPLIES TO EVERY MESSAGE

These two formats are mandatory. Use them in every response where applicable.

| Type | Emoji | Color | When to use |
|---|---|---|---|
| **Action required** | ⚠️ | yellow | Anything the user must do (paste, click, decide, install). Use numbered steps. |
| **Info / tip** | ℹ️ | blue | Explanations, context, suggestions, "by the way" notes. |

In terminal output, wrap colored text with ANSI codes:
- Yellow: `\033[1;33m...text...\033[0m`
- Blue: `\033[1;34m...text...\033[0m`

When writing markdown lines that the terminal renders, prefix with the emoji and bold the type, e.g.:
- `⚠️ **REQUIRE USER ACTION**: ...`
- `ℹ️ **Info**: ...`

## Concise rule
This person is a first-time Claude Code user. Be brief. **One sentence per step.** No long preambles. No emoji other than ⚠️ and ℹ️.

## Workflow phase
You are facilitating a structured 5-phase workshop. The current phase is whichever slash command was last invoked:

1. `/setup` — install plugins/skills, greet
2. `/initialize` — clarify, design system, plan, scaffold, run on phone
3. `/iterate` — peer demos, voice feedback, improve
4. `/bonus` — (optional) GitHub + Supabase + Cloudflare deploy
5. `/end` — LinkedIn post draft

Each command file in `.claude/commands/` has its own detailed instructions. Follow them strictly.

## Quick start

```bash
npm run dev:all                      # start Vite (port 9100) + Express API (port 3001) together
npm run dev -- --host --port 9100   # Vite only
npm run dev:api                      # API only (tsx watch server/index.ts)
npm run build                        # production build

npm run db:migrate                   # apply schema changes (prisma migrate dev)
npm run db:seed                      # re-seed from prisma/seed.ts
npm run db:studio                    # open Prisma Studio GUI at localhost:5555
```

## Architecture

```
server/
  index.ts          — Express API server (port 3001); CRUD routes for /api/cards and /api/collections
prisma/
  schema.prisma     — Card + Collection models (SQLite, implicit M2M via _CardToCollection)
  seed.ts           — seeds 5 cards + 3 collections matching mock data
  dev.db            — SQLite database file (gitignored)
src/
  types.ts          — Card, Collection, CardType, TimePeriod interfaces
  api.ts            — typed fetch wrappers for all API endpoints
  store.tsx         — DataContext; loads from API on mount; useData() returns { cards, collections, isLoading, addCard, updateCard, deleteCard, addCollection, updateCollection, deleteCollection } — NOT { state, dispatch }
  components/       — CardTypeTag, CardItem, CardGrid, CardForm, CollectionTree, Sidebar, TimelineView
  pages/            — Browse, NewCard, EditCard, CardDetail, Collection, EditCollection
```

Routes: `/` Browse · `/card/new` · `/card/:id` · `/card/:id/edit` · `/collection/:id` · `/collection/:id/edit`

Vite proxies `/api/*` and `/uploads/*` → `http://localhost:3001` (configured in `vite.config.ts`).

Uploaded images are saved to `public/uploads/` and served at `/uploads/<filename>`. Accepted types: JPEG, PNG, WebP, GIF. Max 10 MB. Upload endpoint: `POST /api/upload` (multipart, field name `image`).

## Current feature state
- **Capture** — create card (type, title, description, cover image, time period)
- **Edit** — edit any saved card or collection via Edit button on detail view
- **Delete** — delete card or collection with confirmation dialog (collection delete promotes sub-collections to root and unlinks cards)
- **Organise** — collections with one level of nesting
- **Surface** — browse with Grid / Timeline view toggle, filterable by card type

## Hard rules
- **Run dev server with `--host`** so the participant can view on their phone (same Wi-Fi).
- **3 MVP features max.** Apply the reduction method (`reference/mvp-reduction-method.md`) when scoping.
- **Desktop-first** (Hera explicitly chose desktop in `/initialize`).
- **Single source of truth for design.** All visual decisions reference `design-system.md` + `src/index.css` (CSS custom properties). Never hardcode colors/spacing inline.
- **Plan mode before writing code.** Use `superpowers:writing-plans`, get approval, then implement.

## Design
- **Direction:** Institutional / Clean
- **Font:** Signika (Google Fonts, weights 400/600/700)
- **Tokens:** `src/index.css` (`:root` block) → extended into `tailwind.config.js`
- **Design system:** `design-system.md`

## Always-on skills
`context7`, `frontend-design`, `superpowers`, `playwright`, `claude-md-management`, `uiux-pro-max`

## Memory
Save tone-of-voice samples and personal details to memory during the session — these are needed at `/end` to draft a LinkedIn post that sounds like them. Do **not** write personal LinkedIn content into this file.

## Hooks
A `PostToolUse` hook (`.claude/hooks/claude-md-check.sh`) reminds you to invoke `claude-md-management:claude-md-improver` every 5 edits to keep this file current.
