---
description: Build a short project map once so Claude stops re-exploring your code every session. Saves tokens.
---
Create `.claude/project-map.md`, max 80 lines. Use targeted search and at most 15 tool calls. Do not read whole folders.
Sections: PURPOSE (2 lines) | STACK | HOW TO RUN, TYPECHECK/LINT, TARGETED TEST (exact commands, mark unknown ones "unknown") | KEY DIRECTORIES (one line each) | ENTRY POINTS | CONVENTIONS (naming, errors, config, tests) | GOTCHAS and DO-NOT-TOUCH areas | LAST UPDATED (today's date).
Only facts you verified in the code. Never invent. Never include secrets.
Then tell me: "Done. Claude will read this map at the start of each session."
