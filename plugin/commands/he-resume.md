---
description: Continue where you stopped. Reads the saved note and the current git state.
---
Read `.claude/current-task.md` if it exists, then run `git status --short` and `git diff --stat`.
Summarize in at most 6 lines: goal, what is done, what changed since the note, what is next.
If the note is missing or older than the code, say so and ask me one question.
Then propose the next single step and wait for my "go".
