#!/usr/bin/env bash
# Publish this project to GitHub with the GitHub CLI (gh). Prints every command before it runs.
# Usage: bash publish-to-github.sh [repo-name] [--private]
# It never asks for or stores a token: it uses whatever `gh auth login` already set up.
set -euo pipefail
cd "$(dirname "$0")"

REPO="${1:-human-engineer}"
VIS="--public"; [ "${2:-}" = "--private" ] && VIS="--private"
VERSION="$(node -p "require('./package.json').version")"
DESC='Make Claude Code work like a careful senior engineer: safety hooks, proof before "done", 19 slash commands, 3 review agents. Zero dependencies. For coders and non-coders.'

need() { command -v "$1" >/dev/null 2>&1 || { echo "Missing: $1. $2"; exit 1; }; }
run() { echo "+ $*"; "$@"; }

need git "Install it from https://git-scm.com"
need gh "Install it from https://cli.github.com, then run: gh auth login"
need node "Install Node 18+ from https://nodejs.org"
gh auth status >/dev/null 2>&1 || { echo "You are not logged in. Run: gh auth login"; exit 1; }

OWNER="$(gh api user -q .login)"
echo "Publishing as $OWNER/$REPO (version $VERSION)"
if [ "$OWNER/$REPO" != "itzmoksh01/human-engineer" ]; then
  run node scripts/set-repo.js "$OWNER/$REPO"
fi

echo "Running the test suite first..."
run npm test

if [ ! -d .git ]; then run git init -b main; fi
if [ -z "$(git config user.name || true)" ] || [ -z "$(git config user.email || true)" ]; then
  echo "Set your git identity first:"
  echo '  git config --global user.name "Your Name"'
  echo '  git config --global user.email "you@example.com"'
  exit 1
fi
run git add -A
git diff --cached --quiet || run git commit -m "Initial release: human-engineer v$VERSION"

if gh repo view "$OWNER/$REPO" >/dev/null 2>&1; then
  echo "Repository already exists. Adding it as remote and pushing."
  git remote get-url origin >/dev/null 2>&1 || run git remote add origin "https://github.com/$OWNER/$REPO.git"
  run git push -u origin main
else
  run gh repo create "$OWNER/$REPO" $VIS --description "$DESC" --homepage "https://$OWNER.github.io/$REPO/" --source . --remote origin --push
fi

echo "Setting topics and features..."
run gh repo edit "$OWNER/$REPO" --enable-issues --enable-discussions --delete-branch-on-merge \
  --add-topic claude-code --add-topic claude --add-topic ai-coding --add-topic hooks --add-topic guardrails \
  --add-topic prompt-engineering --add-topic context-engineering --add-topic developer-tools --add-topic safety \
  --add-topic skills --add-topic slash-commands --add-topic nodejs || echo "Could not set some repository options. Set them in Settings."

echo "Turning on GitHub Pages (source: GitHub Actions)..."
gh api -X POST "repos/$OWNER/$REPO/pages" -f build_type=workflow >/dev/null 2>&1 || echo "Pages may already be on, or needs a manual switch: Settings > Pages > Source: GitHub Actions."

if ! git rev-parse "v$VERSION" >/dev/null 2>&1; then run git tag -a "v$VERSION" -m "human-engineer v$VERSION"; fi
run git push origin "v$VERSION"

cat <<MSG

Done. Three things only you can do:
  1. Upload assets/social-preview.png at https://github.com/$OWNER/$REPO/settings (Social preview).
  2. Open https://github.com/$OWNER/$REPO/actions and confirm CI is green on all three systems.
  3. Post the welcome message from docs/launch-kit.md in Discussions and pin it.
Site (after the Pages workflow finishes): https://$OWNER.github.io/$REPO/
MSG
