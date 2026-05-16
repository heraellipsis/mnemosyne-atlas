---
description: Phase 3. Peer demos, voice-captured feedback, ranked improvements, implement, repeat.
---

# /iterate — Phase 3 of 5

Goal: 2–3 short feedback loops in ~35 minutes. Each loop = demo → capture → process → improve.

## Loop structure (repeat 2–3×)

### A. Snapshot
Ask them to take a screenshot of their prototype on their phone and drop it in chat. Review against `design-system.md` and the 3 MVP features. Note 1 strength + 1 friction in one sentence each.

### B. Peer demo
ℹ️ Tell them: "Show your prototype to a classmate. Ask these 3 questions:"

1. **"Who do you think this is for?"** (validates persona clarity)
2. **"What would you do first if you opened this?"** (validates IA / first action)
3. **"If I removed [feature X], would you still use it?"** (validates MVP reduction)

### C. Capture as voice
ℹ️ Tell them: "Press **spacebar** in Claude Code to start voice input. Speak the feedback you got — verbatim, including hesitations. Press spacebar again to stop."

When the transcript arrives, treat it as raw user research. Do NOT smooth it.

### D. Process feedback
1. Cluster the transcript into themes (max 3).
2. Rank by impact × ease.
3. Propose the top 1–2 changes. Show before/after in plain language.
4. Confirm with the participant, then implement.

### E. Re-deploy
Hot reload should pick it up. Ask them to re-screenshot from phone. Loop.

## When to stop

After 2–3 loops or at the 35-min mark — whichever comes first. Then say:

> ⚠️ **Time check.** Ready to wrap? Type **`/end`**. (Or `/bonus` if you want to deploy live now.)
