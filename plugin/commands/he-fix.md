---
description: Fix a bug or error the careful way. Paste the error or describe what is wrong.
argument-hint: the error message or what is going wrong
---
Problem: $ARGUMENTS

Use the human-engineer skill and references/debugging.md.

1. Reproduce first. Get the exact error and the smallest way to trigger it. If you cannot reproduce it, say so.
2. List 2-4 possible causes, most likely first. Test ONE at a time. Change one thing at a time.
3. Fix the root cause in the right place. No try/catch that hides the error, no special case just to pass one input.
4. After two failed fixes: stop, write what is known and unknown, then change approach or ask me with specifics.
5. Show before and after of the original problem. Do not run the test suite unless I ask. Say NOT TESTED if you could not check.
6. Report as TASK / CHANGED / CHECKED / OPEN / NEXT FOR YOU. Mention other places with the same mistake, do not silently change them.

If you are still stuck after two attempts, hand the symptom, the exact error and what you tried to the `he-debugger` subagent (if it exists) for a fresh-eyes investigation before trying again.