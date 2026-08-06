#!/usr/bin/env bash
# lib.sh — shared helpers for Claude Code hooks.
#
# EVERYTHING FRAGILE LIVES HERE. If Claude Code changes its hook payload
# shape or blocking mechanism, you fix it in this one file and every guard
# keeps working. See the VERIFY block in README.md.
#
# Requires: jq OR python3 (uses whichever is present).

set -uo pipefail

# --- read the hook payload from stdin exactly once -------------------------
# Claude Code passes a JSON object on stdin describing the tool call the
# agent wants to make. We slurp it here so every guard can read fields.
HOOK_INPUT="$(cat || true)"
export HOOK_INPUT

# Pick a JSON engine. Prefer jq; fall back to python3 (near-universal) so a
# missing jq degrades gracefully instead of blocking every tool call. Only
# if BOTH are absent do we fail loud.
if   command -v jq      >/dev/null 2>&1; then _ENGINE=jq
elif command -v python3 >/dev/null 2>&1; then _ENGINE=py
else
  echo "[hook] neither jq nor python3 found — cannot parse hook input." >&2
  exit 2
fi

# --- field extractor -------------------------------------------------------
# VERIFY these JSON paths against current Claude Code docs. As of the version
# this kit targets: the payload has .tool_name and a .tool_input object whose
# shape depends on the tool. Supports simple dotted paths and one trailing
# `[]` array segment (e.g. .tool_input.edits[].new_string).
json() {
  if [ "$_ENGINE" = jq ]; then
    jq -r "$1 // empty" <<<"$HOOK_INPUT" 2>/dev/null
  else
    HOOK_PATH="$1" python3 -c '
import os, json, sys
try:
    d = json.loads(os.environ.get("HOOK_INPUT", "") or "{}")
except Exception:
    sys.exit(0)
parts = os.environ["HOOK_PATH"].lstrip(".").split(".")
def walk(node, parts):
    if not parts:
        if isinstance(node, (str, int, float)): print(node)
        return
    p, rest = parts[0], parts[1:]
    if p.endswith("[]"):
        key = p[:-2]
        arr = node.get(key, []) if isinstance(node, dict) else []
        for item in (arr or []):
            walk(item, rest)
        return
    nxt = node.get(p) if isinstance(node, dict) else None
    if nxt is not None:
        walk(nxt, rest)
walk(d, parts)
' 2>/dev/null
  fi
}

TOOL_NAME="$(json '.tool_name')"

# Bash tool -> the shell command the agent wants to run.
bash_command() { json '.tool_input.command'; }

# Write/Edit tools -> the file being touched and the content being written.
target_path()  { json '.tool_input.file_path'; }
write_content() {
  # Write gives .content; Edit gives .new_string; MultiEdit gives edits[].
  local c
  c="$(json '.tool_input.content')"
  [ -n "$c" ] && { printf '%s' "$c"; return; }
  c="$(json '.tool_input.new_string')"
  [ -n "$c" ] && { printf '%s' "$c"; return; }
  json '.tool_input.edits[].new_string'
}

# --- decision helpers ------------------------------------------------------
# Two blocking mechanisms exist in Claude Code. Both are supported; DO NOT MIX
# them (JSON is ignored when you exit 2).
#   1. Legacy:     exit 2 with a message on stderr.
#   2. Structured: exit 0 with a JSON object on stdout carrying a
#      permissionDecision + reason. This is the richer path — the reason is
#      delivered to the AGENT (so it can self-correct), not just to a log.
# We default to the structured path because this kit's whole point is guards
# that TEACH, not just block. Set HOOK_BLOCK_MODE=exit2 to use the legacy path.
HOOK_BLOCK_MODE="${HOOK_BLOCK_MODE:-json}"

# _json_escape: produce a JSON string literal for the reason, safely handling
# quotes, slashes, and newlines. Prefer python3 (deterministic); feed jq via a
# pipe with printf '%s' so no trailing newline sneaks into the value.
_json_escape() {
  if command -v python3 >/dev/null 2>&1; then
    MSG="$1" python3 -c 'import os,json;print(json.dumps(os.environ["MSG"]))'
  else
    printf '%s' "$1" | jq -Rs .
  fi
}

# block(reason): veto the action and hand the agent the reason.
block() {
  if [ "$HOOK_BLOCK_MODE" = exit2 ]; then
    echo "[hook BLOCKED] $*" >&2
    exit 2
  fi
  local reason; reason="$(_json_escape "$*")"
  printf '{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"deny","permissionDecisionReason":%s}}\n' "$reason"
  exit 0
}

# warn(note): allow, but surface a note. Non-blocking either way.
warn() {
  echo "[hook warning] $*" >&2
  exit 0
}

# ok(): allow silently.
ok() { exit 0; }

# --- shared secret detection ------------------------------------------------
# Single source of truth for "does this text contain a live secret". Used by
# guard-write.sh (content being written) and guard-bash.sh (command being
# run). Strips obvious placeholders first so templates don't false-positive.
# Prints a kind on match (aws_key|private_key|github_token|slack_token|
# generic_secret) and returns 0; returns 1 with no output on no match.
secret_scan_kind() {
  local scan
  scan="$(grep -Eiv 'your[-_]|placeholder|changeme|xxxx|<[a-z_]+>' <<<"$1" || true)"
  if grep -Eq 'AKIA[0-9A-Z]{16}' <<<"$scan"; then echo aws_key; return 0; fi
  if grep -Eq -- '-----BEGIN [A-Z ]*PRIVATE KEY-----' <<<"$scan"; then echo private_key; return 0; fi
  if grep -Eq 'gh[pousr]_[0-9A-Za-z]{20,}' <<<"$scan"; then echo github_token; return 0; fi
  if grep -Eq 'xox[baprs]-[0-9A-Za-z-]{10,}' <<<"$scan"; then echo slack_token; return 0; fi
  if grep -Eq '(api[_-]?key|secret[_-]?key|access[_-]?token|auth[_-]?token)["'"'"'[:space:]]*[:=]["'"'"'[:space:]]*[A-Za-z0-9_./+-]{16,}' <<<"$scan"; then echo generic_secret; return 0; fi
  return 1
}
