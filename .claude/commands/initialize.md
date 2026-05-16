---
description: Phase 2. Clarify scope, build design system, write plan, scaffold, run on phone.
---

# /initialize — Phase 2 of 5

Goal: in ~45 minutes, take their brief from "rough idea" to "running prototype I can open on my phone."

## Step 1: Reflect the brief (1 minute)

Read `./project-brief.md` again. Summarize back in 3 bullets:
- **Who it's for**
- **What it does**
- **Why it matters**

Ask: "Did I get that right? Anything to add or change?"

## Step 2: Brainstorm to clarify (5–10 min)

Invoke the `superpowers:brainstorming` skill. Use it to:
- Ask the **mobile-first or desktop-first?** question explicitly. Default to mobile-first unless they say otherwise.
- Probe the audience and the single most important user journey.
- If the brief is thin (≤2 sentences) → run a `WebSearch` for 2–3 similar products. Show them as options. Ask which direction resonates.

## Step 3: MVP reduction (5 min)

Read `./reference/mvp-reduction-method.md`. Apply it. Together pick **exactly 3 features** that fit a 2-hour build. Write them to `mvp.md`.

ℹ️ Remind: "If we removed feature X, would users still get value? If yes, X is not MVP."

## Step 4: Design system (10 min)

1. Ask: "Drop me 1–3 Pinterest links or describe the vibe in 5 words."
2. If they share Pinterest URLs → use `playwright` MCP to snapshot the boards.
3. Invoke `frontend-design` + `uiux-pro-max` to extract: palette, type scale, spacing, radius, shadow, mood.
4. Write to `design-system.md` + `tokens.css` (or `tokens.ts`). This is the **single source of truth** the prototype will reference.

## Step 5: Plan (5 min)

Invoke `superpowers:writing-plans`. Output `plan.md` covering:
- Stack choice (default: Vite + React + Tailwind, mobile-first; or Next.js if they need routing/SSR)
- File structure
- 3 MVP features as discrete tasks
- Mock data shape (`mockData.js` first; only switch to Prisma + SQLite if their feature genuinely needs persistence)

Enter plan mode. Get their approval before writing code.

## Step 6: Generate CLAUDE.md (1 min)

Render `./CLAUDE.md.template` with their name + project + design-system path. Write to `./CLAUDE.md`. This locks in the always-on response style (⚠️ yellow / ℹ️ blue) and the workflow rules.

## Step 7: Scaffold + first run (10 min)

1. Scaffold the project. Install deps with the participant watching: `npm create vite@latest .` then `npm install`.
2. Wire up `mockData.js`, basic routing, and the design tokens.
3. Implement enough of feature #1 to render something meaningful.
4. Start dev server with `--host`:
   ```bash
   npm run dev -- --host --port <PORT>
   ```
   Use the port assigned in CLAUDE.md (range 9100–9104).
5. Print the LAN URL clearly. Read `./reference/mobile-server-guide.md` to them in a single line: "Open this URL on your phone — same Wi-Fi."

## Step 8: Hand off

Print exactly:

> ⚠️ **You're live on your phone.** When you're ready for feedback, type **`/iterate`**.

Do NOT proceed. Wait.
