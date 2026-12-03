---
description: Rewrite text (README, PR, commit message, message to a person, code comments) so it sounds like a clear, natural human engineer wrote it.
argument-hint: paste the text, or give a file path
---
Text or file: $ARGUMENTS

Use references/humanization.md.
1. If this is a file path, read it. Run the lint if the skill folder has it: `node <skill folder>/scripts/humanize-lint.js <file>` (skill folder: `.claude/skills/human-engineer`, `~/.claude/skills/human-engineer`, or the plugin's `skills/human-engineer`). Show the findings in one short list.
2. Rewrite: answer first, plain words, active voice, concrete details, no filler openers or closers, no hype words, no emoji unless the original uses them. Keep every fact, number, name, link and code snippet exactly. Do NOT add details, experience or claims that were not in the original. Do NOT claim to be human.
3. For code comments: remove narration, keep the "why".
4. Show the result in a code block, then 2-3 lines on what you changed and why. For a file, show the rewrite first and write it only after I say yes.
5. End with NEXT FOR YOU.
