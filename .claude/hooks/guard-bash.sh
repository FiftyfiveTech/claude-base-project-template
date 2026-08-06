#!/usr/bin/env bash
# guard-bash.sh — PreToolUse hook for the Bash tool.
# Mechanism: read the command the agent proposes, veto the dangerous ones.
# Wire this to: event=PreToolUse, matcher="Bash" (see settings.json).

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=lib.sh
source "$DIR/lib.sh"

CMD="$(bash_command)"
[ -z "$CMD" ] && ok   # nothing to inspect

# 1) Destructive recursive deletes ----------------------------------------
# Any rm with a recursive+force flag combo.
if grep -Eq 'rm[[:space:]]+(-[a-zA-Z]*r[a-zA-Z]*f|-[a-zA-Z]*f[a-zA-Z]*r|-r[[:space:]]+-f|-f[[:space:]]+-r)' <<<"$CMD"; then
  # ...aimed at something we never want blown away.
  if grep -Eq '(^|[[:space:]])(/|~|\*|\.\.)([[:space:]]|$)|\.git([[:space:]/]|$)|\.env|migrations|\.pem|\.key|id_rsa|secrets?' <<<"$CMD"; then
    block "Recursive force-delete targeting a sensitive or repo-wide path: '$CMD'. If you really mean it, run it yourself outside the agent."
  fi
fi

# 2) Force-pushing over history ------------------------------------------
if grep -Eq 'git[[:space:]]+push[[:space:]].*(--force([[:space:]]|$)|-f([[:space:]]|$))' <<<"$CMD"; then
  block "git push --force rewrites shared history. Use --force-with-lease if you must, and only on your own branch: '$CMD'"
fi

# 3) Bypassing the hooks themselves --------------------------------------
if grep -Eq 'git[[:space:]]+.*--no-verify' <<<"$CMD"; then
  block "--no-verify disables the safety hooks. That defeats the point — remove it: '$CMD'"
fi

# 4) Piping the internet straight into a shell ---------------------------
if grep -Eq '(curl|wget)[[:space:]].*\|[[:space:]]*(sudo[[:space:]]+)?(sh|bash)([[:space:]]|$)' <<<"$CMD"; then
  block "Piping a downloaded script directly into a shell runs unreviewed remote code: '$CMD'"
fi

# 5) A literal secret embedded in the command itself ----------------------
# Catches e.g. `curl -H "Authorization: AKIA..."` — a secret already sitting
# in context (pasted, or read some other way) about to be handed to a
# command verbatim instead of via env-var indirection.
case "$(secret_scan_kind "$CMD")" in
  aws_key)        block "That looks like an AWS access key ID inlined in this command: '$CMD'. Reference it via an env var instead, don't paste the literal value." ;;
  private_key)    block "That looks like private key material inlined in this command: '$CMD'." ;;
  github_token)   block "That looks like a GitHub token inlined in this command: '$CMD'. Reference it via an env var instead." ;;
  slack_token)    block "That looks like a Slack token inlined in this command: '$CMD'. Reference it via an env var instead." ;;
  generic_secret) block "That looks like a hardcoded key/token in this command: '$CMD'. Reference it via an env var instead." ;;
esac

# 6) Dumping a secret file straight to stdout ------------------------------
# cat/grep/head/tail/etc. on .env or key material would pull the value into
# the transcript exactly like a direct Read would.
if grep -Eq '(^|[;&|]|[[:space:]])(cat|less|more|head|tail|strings|bat|tac|xxd|hexdump|od)[[:space:]]+[^;&|]*(\.env(\.[A-Za-z0-9_-]+)?|\.pem|\.key|id_rsa(\.pub)?|id_ed25519(\.pub)?|\.aws/credentials|\.kube/config)([[:space:]]|$|;|&|\|)' <<<"$CMD"; then
  case "$CMD" in
    *.env.example*|*.env.sample*|*.example*|*.sample*) : ;;
    *) block "This dumps a secret file's contents to stdout: '$CMD'. Read hooks already deny this via the Read tool — don't route around it through Bash." ;;
  esac
fi

# --- Warnings (allowed, but surfaced) -----------------------------------
if grep -Eq 'git[[:space:]]+reset[[:space:]]+--hard' <<<"$CMD"; then
  warn "git reset --hard discards uncommitted work. Proceeding: '$CMD'"
fi
if grep -Eq 'chmod[[:space:]]+(-R[[:space:]]+)?777' <<<"$CMD"; then
  warn "chmod 777 makes files world-writable. Proceeding: '$CMD'"
fi

ok
