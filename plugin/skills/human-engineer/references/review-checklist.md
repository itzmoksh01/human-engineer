# Self-review checklist (run on your own diff before reporting)

Contents: Scope | Correctness | Errors | Security | Maintainability | Cleanup | Quick commands

Read the diff as a skeptical reviewer who did not write it. Fix what you find, then report.

## Scope
- [ ] Every changed file is needed for the stated goal. No drive-by edits, reformatting or renames.
- [ ] Nothing reused was needlessly rewritten; nothing new duplicates an existing helper.
- [ ] No new dependency, file, layer or abstraction without a one-line reason.
- [ ] Backward compatibility kept (callers, routes, schema, env names, CLI flags).

## Correctness
- [ ] Each "Done when" check from the frame is met by the code (trace it, or run the check).
- [ ] Edge cases: empty, null/undefined, zero, one, many, very large, duplicate, unicode, wrong type, wrong order, timezone/locale where relevant.
- [ ] Off-by-one, async/await and ordering, resource cleanup (files, connections, timers, listeners).
- [ ] Library calls match the installed version (API verified, not remembered).

## Errors
- [ ] Failures at boundaries (input, network, disk, parse, external API) are handled with a useful message.
- [ ] No empty `catch`, no swallowed errors, no fake default that hides a failure.
- [ ] Errors keep context (what failed, which input) without leaking secrets or personal data.
- [ ] Timeouts and retries exist where a network call can hang; retries are bounded.

## Security
- [ ] No secret, token, key or password in code, logs, tests, comments or committed files. Config comes from env vars; `.env.example` has placeholders only.
- [ ] Untrusted input is validated and escaped for where it goes (SQL parameters, shell args, HTML, file paths, regex).
- [ ] No `eval`, shell string concatenation, `dangerouslySetInnerHTML`, disabled TLS or CORS `*` added casually.
- [ ] Authentication and authorization checks are present on new routes/actions and not weakened on old ones.
- [ ] File paths from users cannot escape the intended folder (`..`, absolute paths, symlinks).
- [ ] New dependency is from a trusted, maintained source; version pinned in the project's style.

## Maintainability
- [ ] Names say what things are. Functions do one job. No dead code, no commented-out blocks.
- [ ] Comments explain *why*, not *what*. No stale or misleading comments.
- [ ] Matches existing style and structure; a teammate would not be surprised by it.
- [ ] Simplest thing that works. If you added an abstraction, there are already two or more real uses.

## Cleanup
- [ ] No debug prints, temporary logging, `debugger`, `.only`, hard-coded test data, or scratch files.
- [ ] No unused imports, variables or files created by failed attempts.
- [ ] Generated or lock files changed only when intended.

## Quick commands
```
git status --short
git diff --stat
git diff                      # read it
git diff --check              # whitespace errors, conflict markers
rg -n "console\.log|print\(|debugger|TODO|FIXME|\.only\(" <changed files>
```
Lint/typecheck touched files if the project has them. Do not run the full test suite unless the user asked.
