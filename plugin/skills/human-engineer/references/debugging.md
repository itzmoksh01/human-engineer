# Debugging protocol

Contents: The loop | Reproduce | Hypotheses | Narrow it down | Fix and prove | Stuck recovery | Common traps

## The loop
Reproduce, then observe, then hypothesize, then test ONE thing, then repeat. Fix only after the cause is explained in one sentence you can defend with evidence.

## 1. Reproduce
- Get the exact error text, stack trace, input, environment and steps. Ask the user only for what you cannot get yourself.
- Make a **minimal repro**: smallest input, smallest command, fewest files. A bug you cannot trigger on demand is not yet understood.
- If you cannot reproduce, say so. Do not "fix" a bug you cannot see. Gather logs or add temporary, clearly marked logging, and remove it afterward.

## 2. Hypotheses
Write 2-4 candidate causes, ranked by likelihood x cheapness to test. For each, name the observation that would **prove it wrong**. Read the stack trace from the failing frame outward; the first line in *our* code is usually where to look first, but the cause may be upstream (bad data in).

## 3. Narrow it down
- **Bisect:** `git bisect` for "it used to work"; or comment out half the code or input and see which half still fails.
- **Print or inspect at boundaries:** inputs and outputs of the suspect function, not every line.
- **Compare working vs failing:** same code, different data/env/version? Diff them.
- **Check the boring things first:** wrong file being run, stale build or cache, wrong branch, wrong env vars, wrong working directory, dependency version mismatch, a typo in a name or path.
- Change **one variable at a time**. Record what you tried and what it showed (Current Task note).

## 4. Fix and prove
- Fix the cause, not the symptom. If you are adding a special case to make one input pass, you have not found the cause.
- Prefer the smallest fix in the right layer. Do not mask errors with try/catch, retries or default values.
- **Regression test:** if the project has tests and the user wants tests, add a test that fails before the fix and passes after. Otherwise describe how to reproduce the old failure and show the new result from a targeted check.
- Re-run the original repro. Report the before and after output.
- Ask "where else could the same mistake exist?" Search for the same pattern. Report, do not silently widen the change.

## 5. Stuck recovery (the two-strike rule)
After **two failed fixes** for the same problem:
1. Stop editing.
2. Write down: what I know (observed facts), what I assume, what I have ruled out.
3. Shrink the repro again. Re-read the real error message word by word.
4. Challenge the assumptions: is this the code that actually runs? Is the error where I think it is? Did the previous failed edits leave damage? (`git diff` and revert your own failed attempts.)
5. Try a different angle: read the library source, search for the exact error text, check the library's issues and changelog for the installed version.
6. If still stuck, report to the user: the repro, the facts, the ruled-out causes, and a specific question or a needed resource. Do not keep thrashing.

## Common traps
- Fixing a different bug than the one reported because it was easier to see.
- "It works on my run" after changing two things at once.
- Trusting a log line without checking it comes from the code path you think.
- Timing, ordering and caching bugs: add the smallest deterministic repro (fixed seed, fixed clock, cleared cache) before theorizing.
- Treating a flaky failure as fixed after one pass. Say "passed once, flaky, not proven".
- Editing the test, the mock or the fixture to match broken behavior.
