#!/usr/bin/env bash
# demo-hook-logger.sh — showcase hook: announces which lifecycle event fired,
# and which tool triggered it (for tool events). Never blocks anything.
#
# Two output channels, picked per event:
#   - UserPromptSubmit / SessionStart: stdout JSON with additionalContext —
#     the one channel *confirmed* (by observing this repo's own hooks) to
#     surface text into the conversation itself.
#   - Everything else (PreToolUse, PostToolUse, Stop, SubagentStop,
#     Notification, PreCompact, SessionEnd): appended to demo.log instead of
#     stdout. Reasons: (1) PreToolUse/PostToolUse stdout is where
#     guard-*.sh make real allow/deny decisions — a second JSON producer on
#     that channel risks colliding with those; (2) it's unverified whether
#     additionalContext is even honored outside UserPromptSubmit/SessionStart.
#   For the audience: `tail -f .claude/hooks/demo.log` in a second pane.
#
# VERIFY field names against a real fired payload — see the "raw:" line this
# writes to demo.log the first time each event type fires.

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=lib.sh
source "$DIR/lib.sh"

EVENT="$(json '.hook_event_name')"
TOOL="$(json '.tool_name')"

LOG="$DIR/demo.log"
LINE="[$(date -u +%H:%M:%S 2>/dev/null || echo '??:??:??')] event=${EVENT:-unknown}"
[ -n "$TOOL" ] && LINE="$LINE tool=$TOOL"

{
  echo "$LINE"
  echo "  raw: $HOOK_INPUT"
} >> "$LOG"

case "$EVENT" in
  UserPromptSubmit|SessionStart)
    MSG="hook fired: $EVENT"
    printf '{"hookSpecificOutput":{"hookEventName":%s,"additionalContext":%s}}\n' \
      "$(_json_escape "$EVENT")" "$(_json_escape "$MSG")"
    ;;
esac

exit 0
