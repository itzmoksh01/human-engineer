---
description: Write a commit message and pull request description in a natural human voice from your current changes. Does not commit.
argument-hint: optional context, for example the ticket or the reason
---
Context from me: $ARGUMENTS

Use references/humanization.md. Read `git status --short`, `git diff --stat` and the diff. Do NOT commit, push or open a PR.
Output two code blocks I can copy:
1. COMMIT MESSAGE: imperative subject under about 60 characters that says what and why in plain words; a short body only if the why is not obvious. No emoji, no "Updated files", no marketing words.
2. PR DESCRIPTION with these parts: **What** (2-3 sentences), **Why**, **How it was checked** (honest: list real commands and results, or say "not tested"), **Risk and rollback**, **Notes for the reviewer** (anything surprising).
Write it the way a careful teammate would, grounded in the real diff. Do not invent details, tickets or test results. Do not claim to be human. If trailers like Co-Authored-By are used in this project, follow my preference; ask once if unclear.
