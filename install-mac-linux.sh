#!/bin/sh
# Double-click or run:  sh install-mac-linux.sh
cd "$(dirname "$0")" || exit 1
command -v node >/dev/null 2>&1 || { echo "Node.js is not installed. Get it from https://nodejs.org then run this again."; exit 1; }
echo "human-engineer installer"
printf "Drag your PROJECT FOLDER here and press Enter (or just Enter for ALL projects): "
read -r PROJ
PROJ=$(printf '%s' "$PROJ" | sed "s/^['\"]//; s/['\"]$//; s/[[:space:]]*$//")
if [ -z "$PROJ" ]; then node install.js --user --yes; else node install.js --project "$PROJ" --yes; fi
echo "Finished. Restart Claude Code, then type /he-doctor"
