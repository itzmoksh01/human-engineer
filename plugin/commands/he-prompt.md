---
description: Turn a rough request into a precise, well-structured prompt. Shows it first, runs it only if you say go.
argument-hint: your rough request
---
Rough request: $ARGUMENTS

Use references/prompt-engineering.md. Look at the project only as much as needed (targeted search) so the prompt names real files and commands.
Output ONE prompt in a code block, XML-tagged: <context>, <task>, <constraints> (positive wording), <done_when> (2-4 checks), <non_goals>, <how_to_check>, <output_format>.
Under it, 3 lines max: what you assumed, what you added, what I should confirm.
Then ask: "Run this prompt? (yes / edit)". Do not start the work until I answer.
