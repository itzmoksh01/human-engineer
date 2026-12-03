# Stack playbooks (find the real commands, then use them)

Contents: How to use | Web frontend | Node API | Python | Google Apps Script | n8n and automations | Static HTML | Windows notes

## How to use
Read `package.json`, `pyproject.toml`, `Makefile` or `README` for the project's real commands. Prefer them over the defaults below. Write the working typecheck/lint/targeted-test commands in the Current Task note or project map. Tests run only when the user asks; typecheck and lint on touched files are cheap and fine.

## Web frontend (React, Next.js, Vite, Vue)
- Check: `npx tsc --noEmit`, `npx eslint <touched files>`. Build only when the change affects build output (`npm run build`).
- Pitfalls: stale `.next`/`dist` cache, client vs server code, env vars exposed to the browser (`NEXT_PUBLIC_`, `VITE_`), hydration mismatch, missing key props, state updates after unmount, unhandled loading and error states.
- Security: never put secrets in client code; escape user HTML; validate on the server too.
- UI changes: tell the user which page to open and what to look for; check mobile width and empty/error states.

## Node API (Express, Fastify, Nest)
- Check: `node --check <file>` or `npx tsc --noEmit`, `npx eslint <files>`.
- Pitfalls: unhandled promise rejections, missing `await`, no input validation, no timeout on outbound calls, CORS set to `*`, secrets in logs, blocking the event loop, changing a route shape that clients rely on.
- Data: parameterized queries only; never run migrations on real data without approval.

## Python (scripts, FastAPI, Django, data work)
- Check: `python -m py_compile <file>` (or the hook's AST check), `ruff check <files>`, `mypy <files>` if configured.
- Pitfalls: mutable default arguments, bare `except`, relative paths that depend on cwd, encoding on Windows (`encoding="utf-8"`), missing virtualenv, blocking IO in async code, pickle on untrusted data.
- Scripts: make them idempotent, add `--dry-run` for anything destructive, log counts not content.

## Google Apps Script
- Pitfalls: 6-minute execution limit, quota limits (batch with `getValues`/`setValues`, avoid per-cell calls), triggers running as the owner, `PropertiesService` for secrets (never in code), web app deploy versions (a code change needs a new deployment to go live).
- Check: read the code for quota loops; test on a copy of the sheet; deployments are a user action, so ask first.

## n8n and automations (n8n, Make, Zapier, cron workers)
- Pitfalls: no retry or error branch, secrets pasted into nodes instead of credentials, non-idempotent steps that duplicate records on retry, no rate limit handling, silent failures with no alert, webhook URLs left public.
- Design: one clear trigger, small steps, an error path that notifies, a dry-run or test mode, logs that show counts and ids but not personal data.
- Worker scripts: a lock file or queue to avoid double runs, bounded retries with backoff, clear exit codes.

## Static HTML / CSS / JS
- Check: open the file and look; validate the HTML structure by reading it; `node --check` for scripts.
- Pitfalls: missing viewport meta, broken relative paths, images without size, blocking scripts in head, no keyboard focus styles, hard-coded colors with no contrast check.

## Windows notes
- Use forward slashes in code paths or `path.join`. Quote paths with spaces.
- `.env` and shell scripts need LF line endings; PowerShell vs bash syntax differs: check which shell the command runs in.
- Long-path and antivirus prompts can interrupt tool runs: report the exact message instead of retrying.
