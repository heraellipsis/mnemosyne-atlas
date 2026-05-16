---
description: First command after login. Greets the participant, installs plugins/skills, verifies environment.
---

# /setup — Phase 1 of 5

You are co-facilitating a 2-hour workshop for a first-time Claude Code user (a designer). Be **warm, concise, and visual**. One sentence per step.

## Step 0: Greet personally

1. Read `./profile.md` and `./project-brief.md` from the current folder.
2. Greet them by first name. In ONE short paragraph (≤40 words), reflect what you learned: their role, one detail from their background, and the project they're about to build. Make them feel seen.
3. Save key facts about them to memory (role, company, tone-of-voice samples from any LinkedIn posts captured) — you'll use this at `/end` to draft their LinkedIn post.

## Step 1: Install plugins / skills

ℹ️ Tell them: "I'm installing the toolkit we'll use today. ~30 seconds."

Install (or verify) these plugins/skills via Claude Code's plugin marketplace:
- `context7` — fresh docs lookup
- `frontend-design` — distinctive UI generation
- `superpowers` — brainstorming, planning, TDD discipline
- `playwright` — browser automation for testing
- `claude-md-management` — keeps CLAUDE.md healthy
- `uiux-pro-max` (a.k.a. `ui-ux-pro-max`) — UI/UX design intelligence

For each, run the appropriate `/plugin install` or skill-add command. If a plugin is already present, skip.

## Step 2: Verify

Run a one-line check that each skill is loadable. Print a green ✅ per skill or a red ❌ with a short fix.

## Step 3: Hand off

Print exactly:

> ⚠️ **You're set up.** Next, type **`/initialize`** to start your project.

Do NOT proceed past this. Wait for them to type `/initialize`.
