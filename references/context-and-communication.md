# Context discipline (HEADROOM) and communication (CAVEMAN)

Contents: Spend context wisely | Current Task note | Compaction | Terse style | Report templates | NEXT FOR YOU

## Spend context wisely
- Search before reading. `rg -n "<term>" -g "!node_modules" | head -30`, then read only the line ranges you need (`sed -n '40,90p' file`, or the Read tool with offset and limit).
- Do not re-read a file that has not changed. Remember what it said.
- Trim command output at the source: `| head -40`, `| tail -40`, `| rg -n "error|fail|warn" -m 20`, `--quiet`, `--stat`.
- On failure show only: the error line, the stack frames in our code, and the command. Not the whole log.
- Do not paste large files back into the chat. Refer to path and line numbers.
- Use a subagent only for an independent investigation whose raw output would flood the main context (large search, log digging). Ask it for a short summary with paths.
- Reduce is not ignore: never drop information needed for correctness, security or debugging.

## Current Task note (5 lines, kept in the conversation)
```
GOAL: <outcome in one line>
DONE WHEN: <2-4 checks>
DECISIONS: <what was chosen and why, one line each>
FACTS: <commands that work (targeted test, lint), key files, gotchas found>
OPEN: <unresolved issues, ruled-out causes, next step>
```
Update it when something changes. For work that spans sessions, ask the user whether to save it to a file (for example `.claude/current-task.md`) instead of creating files unprompted.

## Compaction
Context grows with every tool result. At a clean breakpoint (a slice finished, before starting a new subproblem) suggest `/compact` in one line. You cannot run it yourself. After a compaction or a new session, re-read the project's CLAUDE.md rules and the Current Task note before continuing. Do not assume earlier details survived.

## Terse style (CAVEMAN)
- No greetings, no filler, no praise, no "I'll now...", no restating the task, no narrating each tool call.
- Say only: what changed, the key decision (one line), the real result, the open problem.
- Prefer short words and short sentences. Numbers, paths, code and error messages stay exact.
- Short is not incomplete. Expand when risk, surprise or confusion needs it: unexpected finding, destructive action, a trade-off the user must decide.
- Match the user's language. If they write Hinglish, reply in Hinglish. Keep identifiers and code in English.
- One question at a time, with a recommended default.

## Report templates
Standard:
```
TASK: add retry to the upload worker
CHANGED: worker/upload.js (+18 -3): 3 retries, backoff 1s/2s/4s, no retry on 4xx
CHECKED: node --check OK. eslint worker/upload.js -> 0 errors. NOT TESTED at runtime.
OPEN: no test covers upload failures. Assumed network errors surface as ECONNRESET.
NEXT FOR YOU: 1) run `node worker/upload.js sample.png` 2) tell me if you want a targeted test
```
Trivial (one to three lines):
```
Fixed typo in README line 12. Nothing else touched. NOT TESTED (docs only).
```
Blocked:
```
BLOCKED: cannot run the build, node_modules missing and install needs network.
DONE: changes in src/a.js and src/b.js are written, syntax OK.
NEED FROM YOU: run `npm install`, then tell me.
```

## NEXT FOR YOU
End every report with 1-3 plain steps the user should do or provide next. Short, concrete, in the user's language. If there is nothing, write "Nothing needed."
