#!/usr/bin/env bash
# guard-read.sh — PreToolUse hook for the Read tool.
# Mechanism: block reading files that hold real secrets before their
# content ever enters model context (and therefore before it could ever
# be echoed into chat, a later tool call, or a log).
# Wire this to: event=PreToolUse, matcher="Read".

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=lib.sh
source "$DIR/lib.sh"

PATH_="$(target_path)"
[ -z "$PATH_" ] && ok

BASENAME="$(basename "$PATH_")"

# Real env files — templates are fine.
case "$PATH_" in
  *.env|*.env.*)
    case "$BASENAME" in
      .env.example|.env.sample|*.example|*.sample) : ;;
      *) block "$PATH_ holds real secrets. Ask the human for the specific value you need instead of reading the whole file." ;;
    esac
    ;;
esac

# Private key material.
case "$BASENAME" in
  *.pem|*.key|id_rsa|id_rsa.pub|id_ed25519|id_ed25519.pub|id_ecdsa|id_ecdsa.pub|id_dsa|id_dsa.pub)
    block "$PATH_ looks like key material. Never read keys into context." ;;
esac

# Well-known credential stores.
case "$PATH_" in
  */.aws/credentials|.aws/credentials)
    block "$PATH_ holds AWS credentials. Never read this into context." ;;
  */.ssh/*|.ssh/*)
    block "$PATH_ is inside .ssh/ — never read SSH keys/config into context." ;;
  */.kube/config|.kube/config)
    block "$PATH_ is a kubeconfig and may hold cluster credentials. Never read this into context." ;;
esac

ok
