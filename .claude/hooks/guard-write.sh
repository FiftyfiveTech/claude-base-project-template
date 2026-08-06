#!/usr/bin/env bash
# guard-write.sh — PreToolUse hook for Write / Edit / MultiEdit tools.
# Mechanism: read the path + content the agent proposes to write, veto if
# it touches a protected file or contains a secret.
# Wire this to: event=PreToolUse, matcher="Write|Edit|MultiEdit".

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=lib.sh
source "$DIR/lib.sh"

PATH_="$(target_path)"
CONTENT="$(write_content)"
[ -z "$PATH_" ] && ok

BASENAME="$(basename "$PATH_")"

# 1) Protected paths — files the agent should never hand-edit -------------
# Real secrets, VCS internals, and machine-generated lockfiles.
case "$PATH_" in
  *.env|*.env.*)
    case "$BASENAME" in
      .env.example|.env.sample|*.example|*.sample) : ;;  # templates are fine
      *) block "$PATH_ holds real secrets. Edit .env.example instead, and let humans manage the real .env." ;;
    esac
    ;;
esac

case "$PATH_" in
  */.git/*|.git/*)
    block "$PATH_ is inside .git/ — never hand-edit VCS internals." ;;
  */node_modules/*|node_modules/*|*/dist/*|dist/*|*/build/*|build/*)
    block "$PATH_ is generated/vendored. Change the source, not the output." ;;
esac

case "$BASENAME" in
  package-lock.json|yarn.lock|pnpm-lock.yaml|Cargo.lock|poetry.lock|composer.lock|Gemfile.lock|go.sum)
    block "$BASENAME is a lockfile — let the package manager regenerate it, don't hand-edit it." ;;
esac

# CI config: warn, don't block (teams do legitimately touch this).
case "$PATH_" in
  */.github/workflows/*|.github/workflows/*|*.gitlab-ci.yml|.gitlab-ci.yml)
    warn "$PATH_ is CI config — make sure this change is intentional. Proceeding." ;;
esac

# 2) Secret content — a token/key being written into any file ------------
[ -z "$CONTENT" ] && ok
# Skip obvious template/placeholder files.
case "$BASENAME" in *.example|*.sample) ok ;; esac

# Note: we deliberately do NOT strip on the bare word "example" — real AWS
# keys contain EXAMPLE, and stripping it would hide genuine leaks.
# (placeholder-stripping and pattern matching live in lib.sh: secret_scan_kind)
case "$(secret_scan_kind "$CONTENT")" in
  aws_key)        block "That looks like an AWS access key ID in $PATH_. Never commit credentials — use env vars." ;;
  private_key)    block "A private key is being written into $PATH_. Keys belong in a secret store, not the repo." ;;
  github_token)   block "That looks like a GitHub token in $PATH_. Rotate it and use an env var." ;;
  slack_token)    block "That looks like a Slack token in $PATH_. Move it out of source." ;;
  generic_secret) block "A hardcoded key/token assignment was found in $PATH_. Read it from the environment instead." ;;
esac

ok
