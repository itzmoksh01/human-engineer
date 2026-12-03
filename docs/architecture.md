# Architecture

human-engineer has four parts. Each has one job, and none of them needs the others to be useful.

## The parts

| Part | Where it lives | Loaded | Job |
|---|---|---|---|
| Rules block | `CLAUDE.md` (marked block) | every session | The rules that are always true, in about 15 lines |
| Skill | `.claude/skills/human-engineer/SKILL.md` | when a coding task starts | The playbook: modes, loop, evidence ladder, report format |
| References | `.../references/*.md` | one at a time, on demand | Deep guidance: debugging, testing, security, humanization, stacks |
| Commands and agents | `.claude/commands`, `.claude/agents` | when you call them | One-word entry points and read-only second opinions |
| Hooks | `.claude/hooks/human-engineer/he-hook.js` | on every action, outside the model | Enforcement |

The split keeps your context window free. Only the rules block and a short reminder are always present. The heavy material loads when it is needed.

## Hook events

One file, five modes: `node he-hook.js <guard|post|session|stop|doctor>`.

| Event | Mode | What it does |
|---|---|---|
| `PreToolUse` | `guard` | Reads the planned tool call from stdin and answers `allow`, `ask` or `deny` with a reason |
| `PostToolUse` | `post` | Runs a cheap syntax check on the file that was just written; exit code 2 sends the error back |
| `SessionStart` | `session` | Prints the core rules, also after `/compact`, with pointers to the resume note, project map, checks file and lessons |
| `Stop` | `stop` | Checks claims against evidence, then warns about leftover debug code |

### How the guard decides

1. The command is expanded: compound commands are split, and anything inside `bash -c`, `python -c`, `node -e`, `powershell -Command`, `eval`, `$(...)` and backticks is pulled out, up to three levels deep.
2. **Pass one** looks for things that must be denied, in every expanded piece.
3. **Pass two** looks for things that only need a confirmation. A deny anywhere always beats an ask found earlier.
4. Config decides the outcome for each rule: `ask`, `deny` or `allow`.

### How the proof check decides

1. Find the last real prompt, then everything Claude did since.
2. If the final message claims that tests, build, lint or type-check passed (code blocks and quotes are ignored), look for a check command that ran **after the last edit** and **succeeded**.
3. A check that failed, ran before the last edit, or only looks like a check (`cat test.txt`) does not count.
4. If there is no proof and the message does not say "not tested", Claude is sent back once. The `stop_hook_active` flag prevents loops.

## Design decisions

- **Zero dependencies.** Node's standard library only. Nothing to install, nothing to audit.
- **Fail open.** Any internal error means the hook does nothing. A broken hook must never lock someone out of their own tool.
- **Policy as data.** Every rule maps to an `ask`, `deny` or `allow` switch in a small JSON file.
- **Two passes.** A deny hidden inside a wrapper beats an ask on the outside.
- **Simulation mode.** `classify(tool, input, overrides)` runs the real guard without stdin or stdout. The docs playground and the tests use it, so they cannot drift from reality.
- **Reversible install.** Everything the installer adds carries a marker, so uninstall removes only that.
- **Honest limits.** Pattern matching cannot see every disguised command. The README says so.

## Extension points

- Add a rule: `hooks/he-hook.js`, with tests for a caught case, a near-miss and a wrapped variant.
- Add a command or agent: a short markdown file in `commands/` or `agents/`.
- Add guidance: a reference file linked from `SKILL.md`.
- Add your own rules without code: `extraRules` and `protectedPaths` in the config.
