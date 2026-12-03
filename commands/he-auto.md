---
description: Bounded autonomous run. Works through several slices on its own, with a budget and stop rules, and checkpoints.
argument-hint: the goal, and optionally a budget like "max 4 slices"
---
Goal: $ARGUMENTS

Use the human-engineer skill and references/loops.md (Auto loop).
1. First write the TASK BRIEF in 8 lines or fewer. If the goal is vague, ask max 3 questions with defaults, then continue.
2. Budget: at most 5 slices unless I set another number. After each slice: static check, short diff review, one-line progress, update the Current Task note.
3. STOP and report when ANY is true: goal met | blocked | same failure twice | next step is irreversible (delete, deploy, cost, credentials, commit, push, data change) | budget used | you are guessing instead of knowing.
4. Never keep looping to "try harder". Never run the full test suite. Never commit or push.
5. Final report: TASK / CHANGED / CHECKED / OPEN / NEXT FOR YOU, plus how many slices were used.
