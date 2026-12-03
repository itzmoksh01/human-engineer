---
description: Start something new or vague. Claude interviews you in plain words, then writes a one-screen plan to approve.
argument-hint: your idea, even if it is rough
---
My idea: $ARGUMENTS

Use the human-engineer skill (references/prompt-engineering.md and references/non-coder-guide.md).

1. Ask at most 3 questions, one message, each with 2-3 options and a recommended default (use the AskUserQuestion tool if it exists). Ask about outcomes and preferences, never about technical choices I cannot judge.
2. Then write a TASK BRIEF in plain words, max 12 lines: Goal, Who uses it, Must have, Must NOT do, Done when, Assumptions, How I will check it, Rough steps.
3. Stop and wait for my "go". Do not write code before I approve the brief.
