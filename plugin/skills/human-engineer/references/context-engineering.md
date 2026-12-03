# Context engineering (right information, right place, right size)

Contents: Layers | What goes where | Budgets | Context rot | Reset ladder | Project map | Retrieval | Delegation | Session contract

## Layers (from always-on to on-demand)
| Layer | Loaded | Put here | Size |
|---|---|---|---|
| CLAUDE.md | every session | rules and project facts that are always true | under 150 lines |
| Hook reminder | start, resume, after /compact | the 8 core rules | about 10 lines |
| Skill SKILL.md | when a coding task starts | the playbook | under 200 lines |
| References | only when named | deep how-tos | read one at a time |
| Project map (`.claude/project-map.md`) | session start, if present | architecture, commands, gotchas | under 80 lines |
| Current Task note | in conversation, saved by /he-checkpoint | goal, decisions, next step | under 20 lines |
| Code and logs | on demand via search | the actual evidence | line ranges only |

## What goes where
- Always true and short: CLAUDE.md. Rarely needed and long: a reference file or the project map.
- Decisions and why: Current Task note (one line each).
- Facts you verified (commands, paths, gotchas): note now, project map when stable.
- Never store secrets, tokens, personal data, or long logs in any of these.

## Budgets
- Search first, read ranges: `rg -n "term" -g "!node_modules" | head -30`, then 40-80 lines around the hit.
- Command output capped: `| head -40`, `| tail -40`, `| rg -m 20 "error|fail"`.
- One reference file at a time. Do not preload "just in case".
- A finding is summarized in 1-3 lines the moment you learn it; the raw output is then dropped.
- Prefer a 5-line summary of a file over pasting it back.

## Context rot (signs the window is polluted)
You repeat questions already answered. You contradict an earlier decision. You re-read unchanged files. Answers get vaguer or longer. The user says "I told you that". Large dead-end outputs still sit in the history.

## Reset ladder (cheapest first)
1. Write the Current Task note (5 lines).
2. `/compact` at a clean breakpoint (slice finished). You cannot run it yourself: suggest it in one line. Afterwards re-read CLAUDE.md rules and the note.
3. `/he-checkpoint`, then `/clear` for a fresh start and `/he-resume`. Best when the topic changes or the history is mostly dead ends.
4. A new session for a new task. Do not stack unrelated tasks in one long conversation.

## Project map
Build once with `/he-map` (max 80 lines, verified facts only): purpose, stack, run/check commands, key dirs, entry points, conventions, gotchas. If it exists, read it before exploring. If you find it wrong, fix the line and tell the user. It replaces repeated exploration and is the single biggest token saver on repeat sessions.

## Retrieval patterns
- Find by concept in 2-3 wordings, then by symbol, then by string literal from the UI or error.
- Follow calls inward from the entry point; stop when you can name the change point and what must not break.
- Use git for intent: `git log -S "symbol" --oneline`, `git blame -L a,b file`.
- Verify library APIs in the installed version before use.

## Delegation (subagents)
Use when raw output would flood the main context (large search, log digging, comparing options). Give a self-contained brief (prompt-engineering.md), read-only unless needed, ask for a summary of at most 150 words with file:line. Never delegate the final judgment.

## Session contract (what should be true at the start of every task)
1. Rules loaded (CLAUDE.md block + reminder).
2. Project map and Current Task note read if they exist.
3. Task Brief written if the request is vague.
4. Check commands known (typecheck, lint, targeted test) or marked unknown.
