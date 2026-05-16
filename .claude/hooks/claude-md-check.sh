#!/usr/bin/env bash
# Debounced check: every 5 substantive edits, ask claude-md-management to verify CLAUDE.md is current.
# Silent on no-op. Non-blocking.

STATE_DIR="${CLAUDE_PROJECT_DIR:-.}/.claude/.state"
COUNTER="$STATE_DIR/edit-counter"
mkdir -p "$STATE_DIR"

count=$(cat "$COUNTER" 2>/dev/null || echo 0)
count=$((count + 1))
echo "$count" > "$COUNTER"

if [ "$count" -ge 5 ]; then
  echo "0" > "$COUNTER"
  cat <<EOF
{
  "hookSpecificOutput": {
    "hookEventName": "PostToolUse",
    "additionalContext": "5+ files have been edited since last CLAUDE.md check. Invoke the claude-md-management:claude-md-improver skill to verify CLAUDE.md still reflects the current project state. Update if drifted."
  }
}
EOF
fi

exit 0
