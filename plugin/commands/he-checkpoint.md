---
description: Save a short progress note so you can continue later, even in a new session.
argument-hint: optional note
---
Write `.claude/current-task.md`, overwriting it, max 20 lines, plain text:
GOAL: ...
DONE WHEN: ...
DONE SO FAR: ... (mark VERIFIED or NOT TESTED)
DECISIONS: one line each, with the reason
FACTS: working commands, key files, gotchas
OPEN: unresolved issues, causes already ruled out
NEXT STEP: the single next action
User note: $ARGUMENTS
Do not include secrets. Then say: "Saved. In a new session, type /he-resume."
