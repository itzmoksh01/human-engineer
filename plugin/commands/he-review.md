---
description: Review the current changes like a strict senior reviewer. Read-only, nothing is changed.
argument-hint: optional focus, for example security or the login change
---
Review my current changes. Focus (optional): $ARGUMENTS

Read-only. Do not edit files. Use the human-engineer skill and references/review-checklist.md.
1. Run `git status --short` and `git diff --stat`, then read the diff. If there is no diff, review the files I name.
2. Report findings by severity: MUST FIX (bug, security, data loss), SHOULD FIX, NICE TO HAVE. Each finding: file:line, what is wrong, why it matters, the smallest fix.
3. Also say what is good, in one line, and what you could not check.
4. End with a verdict: SAFE TO SHIP / FIX FIRST, and 1-3 NEXT FOR YOU steps.

If the `he-reviewer` subagent exists, delegate the reading and judging to it (fresh context), then present its findings in your own words, keeping its file:line references.