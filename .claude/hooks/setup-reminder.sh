#!/usr/bin/env bash
# setup-reminder.sh — SessionStart hook.
# Fires on every session start. Checks for .claude/.setup-complete.
# If missing: prints one-time setup instructions for the user to follow.
# Once the user creates the marker file, this hook exits silently forever.
# This hook NEVER blocks — it is informational only.
#
# Plain stdout on a SessionStart hook only reaches the model's context, not
# the user's terminal. Emit JSON instead: systemMessage renders to the user,
# hookSpecificOutput.additionalContext keeps the model aware too.

MARKER="${CLAUDE_PROJECT_DIR:-$(pwd)}/.claude/.setup-complete"

# Already set up — exit silently.
[ -f "$MARKER" ] && exit 0

MSG="$(cat <<'EOF'

╔══════════════════════════════════════════════════════════════════╗
║        LEAVE MANAGEMENT STARTER — ONE-TIME SETUP REQUIRED       ║
╚══════════════════════════════════════════════════════════════════╝

Complete these steps once. After Step 3, this message will not appear again.

─── STEP 1: Install Codebase Memory MCP ──────────────────────────
Auto-configures Claude Code settings. Run in your terminal:

  macOS / Linux:
    curl -fsSL https://raw.githubusercontent.com/DeusData/codebase-memory-mcp/4bbe0984f785b097956fe95f976111b043122848/install.sh | bash

  Windows (PowerShell):
    Invoke-WebRequest -Uri https://raw.githubusercontent.com/DeusData/codebase-memory-mcp/4bbe0984f785b097956fe95f976111b043122848/install.ps1 -OutFile install.ps1
    Unblock-File .\install.ps1
    .\install.ps1

─── STEP 2: Install plugins (run inside Claude Code CLI {terminal}) ─────────────
Must-have:
  /plugin install code-simplifier@claude-plugins-official
  /plugin install playwright@claude-plugins-official
  /plugin install code-review@claude-plugins-official
  /plugin install commit-commands@claude-plugins-official
  /plugin install github@claude-plugins-official

Optional (documentation):
  /plugin marketplace add wshobson/agents
  /plugin install code-documentation@claude-code-workflows
  /plugin install documentation-generation@claude-code-workflows

─── STEP 3: Add your Odoo token ──────────────────────────────────
Get your token: https://odoo-mcp-b2604f7d.ownkube.io/oauth/login

Create .claude/settings.local.json in your project root:
  {
    "env": {
      "ODOO_MCP_TOKEN": "your-token-here"
    }
  }

─── STEP 4: Silence this reminder ────────────────────────────────
  touch .claude/.setup-complete   (macOS/Linux)
  New-Item .claude/.setup-complete (Windows PowerShell)

Then restart Claude Code. Setup complete!

══════════════════════════════════════════════════════════════════
EOF
)"

if command -v python3 >/dev/null 2>&1; then
  MSG="$MSG" python3 -c '
import json, os
msg = os.environ["MSG"]
print(json.dumps({
    "systemMessage": msg,
    "hookSpecificOutput": {"hookEventName": "SessionStart", "additionalContext": msg},
}))
'
elif command -v jq >/dev/null 2>&1; then
  jq -n --arg msg "$MSG" \
    '{systemMessage: $msg, hookSpecificOutput: {hookEventName: "SessionStart", additionalContext: $msg}}'
else
  # Neither engine present — fall back to plain stdout (model-only, degraded).
  printf '%s\n' "$MSG"
fi

exit 0
