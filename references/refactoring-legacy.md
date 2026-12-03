# Refactoring and legacy code

Contents: First, do no harm | Understand it | Make a safety net | Small steps | Patterns | Strangler approach | When not to refactor

## First, do no harm
Refactoring changes structure, not behavior. If behavior must change too, do it in a separate step and say so. Never mix a refactor with a feature in one diff unless the user asks.

## Understand it first
- Read the entry point and one full path through it. Draw the flow in 5 lines.
- `git log --oneline -n 15 -- <file>` and `git blame` the odd parts: weird code often fixes a real bug.
- Search for every caller before touching a shared function.
- Note what you could not understand. Leave it alone.

## Make a safety net (proportional)
Before changing risky legacy code: capture current behavior with a **characterization check**, such as a small script that prints outputs for sample inputs, a snapshot, or an existing test. Run it before and after. If the user does not want tests, keep the script out of the repo and show before/after output.

## Small steps, each one checkable
1. Rename for clarity (one name at a time, search all uses).
2. Extract a function or variable (pure move, no logic change).
3. Remove dead code you can prove is unused (search, check dynamic use, check config and templates).
4. Introduce a seam (a parameter or interface) only where you need one to test or replace something.
5. Replace the internals; keep the signature.
After each step the project must still run and the safety net must still match.

## Patterns that help
- Guard clauses instead of deep nesting.
- Replace magic numbers and strings with named constants.
- Split a long function by responsibility, not by line count.
- Make data flow explicit: fewer globals, fewer hidden inputs.
- Fail early with clear errors at boundaries.

## Strangler approach (replacing something big)
Put new code beside the old, route one slice of traffic or one use case to the new path, compare results, then widen. Keep the old path until the new one has proven itself. Each step is reversible.

## When not to refactor
No safety net and high risk; the code is about to be deleted; deadline pressure and the user did not ask; you would touch many unrelated files. Report the smell and a suggested plan instead.

## Report
What changed structurally, what was deliberately left alone, how behavior was shown unchanged (command and output), and the next safe step.
