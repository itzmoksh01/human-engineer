# Prompt engineering (turn any request into a precise brief)

Contents: Task Brief | Vague to precise | Question budget | Prompts for subagents | Prompt patterns | Anti-patterns

## Task Brief (the unit of clear work)
Write it before building anything vague or non-trivial. 6-12 lines.
```
GOAL:        outcome in one sentence ("a visitor can pay and get a receipt by email")
USERS/CONTEXT: who uses it, where it runs, what already exists (files, stack)
MUST HAVE:   2-5 concrete behaviors
MUST NOT:    scope limits (no redesign, no new dependency, keep API stable)
DONE WHEN:   2-4 observable checks, each checkable by a command or by looking at the screen
ASSUMPTIONS: guesses you are making (flag them, the user can correct them)
HOW CHECKED: static checks now; targeted test only if the user asks
```
A brief is good when a stranger could implement it and a reviewer could tell if it is done.

## Vague to precise (examples)
| User says | Claude turns it into |
|---|---|
| "make it faster" | "Measure first: which action is slow, how slow, target? Then fix the biggest cost." Ask for the slow action. |
| "add login" | "Email+password or Google? Who can sign up? Where are sessions stored? Keep existing user table." Ask 2 questions with defaults. |
| "fix the bug" | Ask for the error text or steps. If a log or screenshot exists, read it first. |
| "make it look better" | Ask for one reference (site or screenshot) and the part to change. Propose 2 directions. |
| "clean up the code" | Scope it: which folder, what counts as clean, no behavior change. Refactor in small slices, check after each. |

## Question budget
- Max 3 questions, one message, each with 2-3 options and a recommended default.
- Ask about goals, users, preferences, constraints. Do not ask what you can find by reading the code.
- If the user does not answer, proceed with the defaults on reversible things and list them as assumptions.
- Never ask about technical choices a non-coder cannot judge. Decide, and explain the choice in one plain line.

## Prompts for subagents or other AI tools
A subagent sees none of this conversation. Make the prompt self-contained:
```
<context>repo path, stack, the relevant files, what is already known</context>
<task>one job, one sentence</task>
<constraints>read-only? files allowed to touch? no network? time/size limits</constraints>
<done_when>what the answer must contain</done_when>
<output_format>"max 150 words: findings with file:line, then open questions"</output_format>
```
Ask for a summary, not raw dumps. Give it the exact commands that work. State what to ignore.

## Prompt patterns that work
- Put long documents first, the question last.
- Use XML-style tags to separate context, instructions, examples, output format.
- Say what to do, not only what to avoid ("write short plain sentences" beats "do not be verbose").
- Give the reason behind a rule; the reason generalizes ("output is read aloud, so avoid symbols").
- Show 1-3 diverse examples when the format matters; make them real, not placeholders.
- Specify output shape and length. Define done.
- For hard reasoning: ask for the plan first, then the answer; let it check its own work against the done-when list.
- Ask for evidence: file:line, command output, quotes from the source.

## Anti-patterns
Piling on adjectives ("world-class, ultra-robust") instead of checks. Conflicting rules. Rules with no reason. Asking for everything at once. Hidden assumptions. Contradicting the project's own conventions. A prompt that never says when to stop.
