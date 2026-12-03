---
description: Find this project's real check commands, test them cheaply, and save them so every session uses the right ones.
---
Use the human-engineer skill (references/stack-playbooks.md and references/testing.md).
1. Read only what you need: `package.json` scripts, `pyproject.toml`, `Makefile`, CI config (`.github/workflows`), `README` run section.
2. Work out these commands: `typecheck`, `lint`, `build`, `test_targeted` (with `<file>` placeholder), `test_full`.
3. Run ONLY the cheap static ones (typecheck, lint on one file) to confirm they work. Do NOT run `build`, `test_targeted` or `test_full` unless I ask.
4. Write `.claude/checks.json`, for example: `{"typecheck":"npx tsc --noEmit","lint":"npx eslint","build":"npm run build","test_targeted":"npx jest <file>","test_full":"npm test"}`. Leave out anything you could not find. Add a `"_note"` key saying which ones you actually ran.
5. Tell me in plain words what was found, what ran OK, what is unknown, then NEXT FOR YOU (1-3 steps).
Never invent a command. Never include secrets.
