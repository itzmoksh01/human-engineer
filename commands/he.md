---
description: Do any coding task the careful way (frame, plan, build small, check, report). Works for coders and non-coders.
argument-hint: what you want, in plain words
---
Task from the user: $ARGUMENTS

Use the human-engineer skill and follow its loop.

1. If the task text above is empty, ask ONE question: "What do you want to build or fix?" and stop.
2. Pick the mode (QUICK, STANDARD or DEEP). State it in four words, no lecture.
3. Frame: goal, done-when (2-4 checks), assumptions. If the request is vague and a wrong guess is costly, ask at most 3 short questions, each with a recommended default.
4. Recon the existing code before writing anything. Reuse what exists.
5. Build in small slices. Check only your own change (static checks; no tests unless I ask).
6. Review your own diff. Then report as TASK / CHANGED / CHECKED / OPEN / NEXT FOR YOU.

If I seem non-technical, use plain words and tell me exactly what to click or run.
