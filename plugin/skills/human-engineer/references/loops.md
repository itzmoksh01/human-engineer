# Loops (how to repeat work safely)

Contents: Loop catalog | Invariants | Budgets and stop rules | Progress ledger | Escalation | Checkpoints | Loop smells

## Loop catalog
| Loop | Use for | Cycle |
|---|---|---|
| Build | features | frame, recon, plan, slice, static check, self-review, next slice |
| Fix | bugs | reproduce, hypothesize, test ONE thing, fix root cause, show before/after |
| Review | before reporting | read own diff, checklist, fix findings, read again once |
| Explore | unfamiliar code | question, targeted search, read lines, write 3-line finding, repeat max 8 times |
| Auto | multi-slice work with little supervision | brief, then N slices each ending in check, diff glance, ledger line |

## Invariants (true after every iteration)
1. The project still runs (or you know exactly why not).
2. The diff contains only intended changes.
3. You can say what you learned or achieved in one sentence.
4. The next step is smaller or clearer than the last one.
If any of these fails, stop looping and diagnose.

## Budgets and stop rules
Every loop has a budget set BEFORE it starts: number of slices or iterations (default 5), and a rough tool-call ceiling (default 25 per slice). Stop and report when ANY holds:
- goal met (done-when checks satisfied)
- blocked by something only the user can supply
- the same failure appeared twice
- the next step is irreversible or needs approval (delete, deploy, cost, credentials, data, commit, push)
- budget used up
- you notice you are guessing, not knowing
Stopping early and reporting honestly is a success, not a failure.

## Progress ledger (one line per iteration, in the Current Task note)
`#3 added retry wrapper -> node --check OK -> next: wire into worker`
No-progress detection: if two consecutive ledger lines say nearly the same thing, or the same error text appears again, the loop is stuck. Change approach or escalate.

## Escalation ladder
1. Re-read the actual error and your last change.
2. Shrink the repro. Revert your own failed attempts (`git diff`, undo only your edits).
3. Check assumptions: right file, right build, right environment, right version.
4. Read the library source or docs for the installed version.
5. Ask the user with: the repro, facts, ruled-out causes, one specific question.
Never retry the same command hoping for a different result. Never widen the change to "try something".

## Checkpoints
After each slice in a long task: update the Current Task note. For work that outlives the session, suggest `/he-checkpoint`. A checkpoint is the project state plus the next step, so a fresh session can resume with `/he-resume`.

## Parallel work
Only split work that is independent: different files, no shared state, clear merge point. Each worker gets a self-contained brief (see prompt-engineering.md) and returns a short summary. You review the combined diff once.

## Loop smells
Growing diff with shrinking clarity. "One more tweak" repeated. Fixing symptoms in new places. Skipping the check "to save time". Re-reading the same files. Ledger lines that do not name a result.
