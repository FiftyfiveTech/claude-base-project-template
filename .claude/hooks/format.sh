#!/usr/bin/env bash
# format.sh — PostToolUse hook for Write / Edit / MultiEdit.
# Mechanism: after the agent writes a file, tidy it. This one REACTS, it does
# not veto. It must never block (exit non-zero) and must be idempotent —
# running it twice on the same file changes nothing the second time.
# Wire this to: event=PostToolUse, matcher="Write|Edit|MultiEdit".

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=lib.sh
source "$DIR/lib.sh"

FILE="$(target_path)"
[ -z "$FILE" ] && ok
[ -f "$FILE" ] || ok

run() { "$@" >/dev/null 2>&1 || true; }   # never let a formatter failure block

# --- THE CUSTOMIZATION SEAM ---------------------------------------------
# If a project drops its own formatter script here, we defer to it entirely.
# This is how one generic kit serves every stack: the repo owns the specifics.
LOCAL="$DIR/format.local.sh"
if [ -x "$LOCAL" ]; then
  run "$LOCAL" "$FILE"
  ok
fi

# --- Default dispatch by extension --------------------------------------
# Each branch runs a formatter ONLY if it's installed; otherwise it no-ops
# quietly. Add or swap tools to taste.
have() { command -v "$1" >/dev/null 2>&1; }

case "$FILE" in
  *.js|*.jsx|*.ts|*.tsx|*.json|*.css|*.scss|*.html|*.md|*.yml|*.yaml)
    have prettier && run prettier --write "$FILE" ;;
  *.py)
    if   have ruff;  then run ruff format "$FILE"
    elif have black; then run black -q "$FILE"; fi ;;
  *.go)
    have gofmt && run gofmt -w "$FILE" ;;
  *.rs)
    have rustfmt && run rustfmt "$FILE" ;;
  *.rb)
    have rubocop && run rubocop -A "$FILE" ;;
  *.java)
    have google-java-format && run google-java-format -i "$FILE" ;;
  *.php)
    have php-cs-fixer && run php-cs-fixer fix "$FILE" ;;
  *.sh)
    have shfmt && run shfmt -w "$FILE" ;;
esac

ok
