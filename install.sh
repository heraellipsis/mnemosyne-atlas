#!/usr/bin/env bash
# One-paste installer for Claude Code (macOS / Linux / WSL)
# Designed for designers — non-technical, zero assumptions.
set -e

YEL='\033[1;33m'; BLU='\033[1;34m'; GRN='\033[1;32m'; RED='\033[1;31m'; RST='\033[0m'
info()  { printf "${BLU}ℹ️  %s${RST}\n" "$1"; }
warn()  { printf "${YEL}⚠️  %s${RST}\n" "$1"; }
ok()    { printf "${GRN}✅ %s${RST}\n" "$1"; }
fail()  { printf "${RED}❌ %s${RST}\n" "$1"; exit 1; }

info "Setting up your Claude Code environment. This takes ~2 minutes."

# 1. Node.js ≥ 18
if command -v node >/dev/null 2>&1; then
  NODE_MAJOR=$(node -v | sed 's/v//' | cut -d. -f1)
  if [ "$NODE_MAJOR" -ge 18 ]; then
    ok "Node.js $(node -v) detected"
  else
    warn "Node.js too old ($(node -v)). Installing latest LTS via nvm..."
    INSTALL_NODE=1
  fi
else
  warn "Node.js not found. Installing via nvm..."
  INSTALL_NODE=1
fi

if [ "${INSTALL_NODE:-0}" = "1" ]; then
  if ! command -v nvm >/dev/null 2>&1; then
    curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
    export NVM_DIR="$HOME/.nvm"
    # shellcheck source=/dev/null
    [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
  fi
  nvm install --lts
  nvm use --lts
  ok "Node.js $(node -v) installed"
fi

# 2. Claude Code
if command -v claude >/dev/null 2>&1; then
  ok "Claude Code already installed: $(claude --version 2>/dev/null || echo 'present')"
else
  info "Installing Claude Code globally..."
  npm install -g @anthropic-ai/claude-code || fail "npm install failed. Try: sudo npm install -g @anthropic-ai/claude-code"
  ok "Claude Code installed"
fi

# 3. Final checks
command -v claude >/dev/null 2>&1 || fail "Claude not on PATH. Restart your terminal and re-run."

echo ""
ok "All set!"
echo ""
warn "NEXT STEPS:"
echo "  1. In this same folder, type:  ${GRN}claude${RST}"
echo "  2. Login with the trial code Ju gave you"
echo "  3. Once Claude prompts you, type:  ${GRN}/setup${RST}"
echo ""
