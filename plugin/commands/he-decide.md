---
description: Write a short decision record (what we chose, why, what we gave up, how to undo it).
argument-hint: the decision, for example "use SQLite instead of Postgres"
---
Decision: $ARGUMENTS

Write a decision record of at most 25 lines, in plain words:
TITLE | DATE (today) | CONTEXT (why a decision was needed) | OPTIONS (2-3, each with cost and risk) | DECISION (what we chose and the main reason) | CONSEQUENCES (what gets easier, what gets harder) | ROLLBACK (how to change our mind) | REVISIT WHEN (the signal that this decision should be reconsidered).
Base it only on what I told you and what is in the code. Mark unknowns "unknown". Show it in chat. Save it to `docs/decisions/NNNN-short-title.md` only if I say yes.
