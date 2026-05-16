# Paste this into Antigravity's CLI (Gemini or Claude)

Copy everything between the lines below and paste it as your first message in Antigravity's CLI panel. The agent will install everything you need, then hand off to Claude Code.

---

I'm in a hands-on workshop run by Ju Hu. I'm a designer, not a developer — please handle all install steps automatically and only ask me to act when absolutely necessary.

My working folder is the one currently open in Antigravity. Inside it you will find `install.sh` (macOS/Linux) and `install-windows.ps1` (Windows).

Please:

1. Detect my OS.
2. Open the integrated terminal in this folder.
3. Run the matching installer:
   - macOS / Linux: `bash ./install.sh`
   - Windows: `powershell -ExecutionPolicy Bypass -File ./install-windows.ps1`
4. If anything fails (missing permissions, network, PATH issues), diagnose and fix it for me. Common fixes: install Homebrew if missing on macOS, use `sudo` only if absolutely required, fall back to `npx` if `npm -g` is blocked.
5. When the installer prints "All set!", verify Claude Code works by running: `claude --version`
6. Then tell me to:
   - Type `claude` in the terminal to start Claude Code
   - Login with the trial code Ju gave me
   - Once logged in, type **`/setup`** as my very first command

Be concise. Use ⚠️ for things I need to do, ℹ️ for explanations. Don't dump logs unless something fails.
