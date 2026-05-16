# Feedback capture protocol

During `/iterate`, the participant demos to a peer and captures the feedback as a voice transcript.

## How to capture
1. Hand your laptop to your partner (or stand next to them with the prototype on your phone).
2. Press **spacebar** in Claude Code → starts voice input.
3. Speak the feedback you just heard — verbatim, including pauses and hedging. Don't summarize.
4. Press **spacebar** again to stop.
5. Claude reads the raw transcript and processes it.

## Why verbatim
Smoothed feedback hides the real signal. "Um, I don't really know what this button does, I guess?" tells you more than "user found the button confusing."

## The 3 questions to ask your peer
1. Who do you think this is for?
2. What would you do first if you opened this?
3. If I removed [feature X], would you still use it?

## What Claude does with the transcript
- Clusters the feedback into max 3 themes
- Ranks by impact × ease
- Proposes the top 1–2 changes with before/after
- Waits for your approval, then implements
