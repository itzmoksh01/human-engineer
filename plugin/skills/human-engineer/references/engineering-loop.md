# Engineering loop: details

Contents: Recon recipes | Verify a library API | Deep mode | Data and migrations | Changing public interfaces | Dependencies

## Recon recipes
Goal: learn the project's way of doing the thing in as few reads as possible.

- Find similar code: `rg -n "<keyword>" -g "!node_modules" -g "!dist" | head -30` (fallback: `grep -rn`). Search for the *concept* in 2-3 wordings.
- Find the entry point of a feature: search the route, event name, CLI flag or UI string, then follow calls inward.
- Find conventions: open one recent, well-written file in the same folder. Match its imports, error style, naming, comments.
- Find how it is run: `package.json` scripts, `Makefile`, `pyproject.toml`, `README`, CI config. Note the **targeted** test and lint commands once, keep them in the Current Task note.
- Find history and intent: `git log --oneline -n 10 -- <file>`, `git log -S "<symbol>" --oneline`, `git blame -L a,b <file>`.
- Find tests that cover the area: `rg -n "<symbol>" -g "*test*" -g "*spec*"`.
- Stop when you can say: where the change goes, what it must not break, and which existing example you are copying.

## Verify a library API (do this before using it)
Training memory of APIs goes stale. Check the installed version.
- Node: read `package.json` + lockfile for the version. `rg -n "export (function|const|class) <name>" node_modules/<pkg>` or open `node_modules/<pkg>/**/*.d.ts`.
- Python: `python -c "import <mod>, inspect; print(<mod>.__version__); help(<mod>.<fn>)"` or `pip show <pkg>`.
- Go / Rust / Java: read the module source in the module cache or the docs for the pinned version.
- Not installed: say so, pick the dependency only if the project truly needs it, state the reason in one line.
- If you cannot verify, mark the line `ASSUMED` in the report.

## Deep mode (architecture, auth, payments, migrations, concurrency, hard to undo)
Write the plan down (in the reply or a short markdown the user can read) before touching code.
1. **Requirements:** what must be true after; what must not change; performance, security and compatibility constraints.
2. **Current state:** the relevant modules and data flow, from reading the code, not guessing.
3. **Options:** 2-3 approaches. For each: how it works, cost, risk, reversibility. Recommend one and say why.
4. **Risk register:** top 3 ways this goes wrong and how you will notice.
5. **Increments:** small steps, each leaves the system working. Order them so the riskiest assumption is tested first.
6. **Rollback:** how to undo each step. If a step has no rollback, it needs the user's explicit go-ahead.
7. **Checks per step:** what proves the step worked (static check now, targeted test if the user wants it).
8. **Decision record:** after finishing, add one line to the project notes: date, decision, reason.
Get the user's go-ahead on the plan before irreversible steps. Reversible steps can proceed.

## Data and migrations
- Never run a destructive migration, bulk delete or update on real data without explicit approval. Show the exact statement and affected-row estimate first.
- Prefer additive changes: add column, backfill, switch reads, then (later, separately) drop.
- Never modify production data to "verify" something. Use a copy, a fixture or a dry-run flag.
- Make scripts idempotent and resumable; log counts, not secrets or personal data.

## Changing public interfaces
Anything other code, other services or users depend on (function signatures, API routes, CLI flags, file formats, env var names, DB schema):
- Search for every caller before changing it.
- Keep backward compatibility unless the user decided otherwise. Deprecate, do not delete.
- List the callers you updated and any you could not reach.

## Dependencies
Add one only if the standard library or an existing dependency cannot do it cheaply. Prefer maintained, widely used packages. Pin to the project's existing versioning style. State name, purpose and size/risk in one line. Never add a package to save five lines.
