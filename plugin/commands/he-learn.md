---
description: Save a lesson from a mistake so Claude does not repeat it in this project.
argument-hint: what went wrong or the rule to remember (optional)
---
Lesson from me: $ARGUMENTS

If I gave no text, take the most recent mistake or correction from this conversation.
1. Write ONE line: `- When <situation>, do <rule> (because <reason>).` Specific and short. No secrets, no personal data.
2. Read `.claude/lessons.md` if it exists. If a similar line exists, improve it instead of adding a duplicate.
3. Keep the file at 20 lines or fewer: merge or drop the oldest and least useful.
4. Save to `.claude/lessons.md` and tell me in one line what was saved.
This file is read at the start of every session in this project.
