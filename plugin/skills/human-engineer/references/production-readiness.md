# Production readiness (used by /he-ship and DEEP mode)

Contents: Tiers | Checklist | Verdict format

## Tiers (pick one, say which)
- **Prototype:** works on the happy path, may be rough. Needs: no secrets in code, clear "this is a prototype" note.
- **Internal tool:** used by a team. Adds: error messages people can act on, basic logging, config via env, a README with run steps.
- **Production:** used by customers or money or personal data. Adds everything below.

## Checklist (mark each PASS / FAIL / N/A / UNKNOWN, never guess PASS)
**Config and secrets**
- Secrets only from env or a secret store; `.env` ignored by git; `.env.example` present.
- Separate dev and production settings; no debug mode in production.
**Correctness and errors**
- Happy path, empty, error and boundary cases covered by the code (and by tests if the user wants them).
- Failures at every boundary handled with a useful message; no silent catch; timeouts and bounded retries on network calls.
**Security**
- Input validated; output escaped; queries parameterized; auth and authorization on every new route/action; rate limits where abuse is possible.
- Dependencies maintained and pinned; no known-vulnerable versions you introduced.
**Data safety**
- Migrations reversible or backed up; no destructive change without approval; backups exist for important data; no real personal data in logs or tests.
**Observability**
- Logs show what happened (ids, counts, durations), not secrets; errors are visible to someone; a way to tell if the service is up.
**Performance**
- No obvious N+1, unbounded loops, or loading everything into memory; heavy work is paged or queued.
**Operations**
- How to run, deploy, roll back and restart is written down; the deploy is a user action.
**UI (if any)**
- Works at phone width; loading, empty and error states; keyboard and contrast basics.
**Docs**
- README covers purpose, setup, run, check, known limits.

## Verdict format
```
VERDICT: READY | READY WITH CONDITIONS | NOT READY
TIER: prototype | internal | production
BLOCKERS: items that must be fixed (file:line or area)
CONDITIONS: things the owner must accept or do
VERIFIED: what was actually checked (command -> result)
NOT TESTED: what was not run
NEXT FOR YOU: 1-3 steps
```
