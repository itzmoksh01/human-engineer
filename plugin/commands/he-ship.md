---
description: Pre-ship check. Review changes, scan for secrets and leftovers, list what to verify. Does NOT commit or deploy.
argument-hint: optional, what you are shipping
---
Prepare to ship: $ARGUMENTS

Use the human-engineer skill, references/review-checklist.md and references/production-readiness.md. Do NOT commit, push or deploy.
1. `git status --short`, `git diff --stat`, read the diff.
2. Scan changed files for secrets, debug prints, TODO/FIXME, `.only`, stray files.
3. Run cheap static checks only (typecheck, lint on touched files) if the project has them.
4. Ask me ONE question: "Do you want me to run the targeted tests for these changes?" Run them only if I say yes.
5. Report: READY / NOT READY (with reasons), what is VERIFIED vs NOT TESTED, a suggested commit message, and manual checks for me (what to open or click).
6. Say that I must tell you explicitly if I want a commit, push or deploy.

For changes touching auth, payments, file handling, user input, secrets or new dependencies, also ask the `he-security` subagent (if it exists) for a read-only pass on the diff. Offer `/he-pr` for the commit message and PR description.