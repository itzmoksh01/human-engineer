# Incident response (something is broken in production or a live system)

Contents: Stay calm | First 10 minutes | Stabilize | Find the cause | Fix and verify | After

## Stay calm, stay small
Production problems reward steady, small, reversible moves. Do not experiment on live systems. Do not make three changes at once. Tell the user what you are about to do before any action that touches live data or services.

## First 10 minutes
1. **What is the impact?** Who is affected, since when, how bad (down, slow, wrong data, security)?
2. **What changed recently?** Deploys, config, dependencies, traffic, data, expiring certificates or tokens, quotas, time-based jobs. `git log --since="2 days ago" --oneline`.
3. **Is it still getting worse?** If data is being corrupted or leaked, stopping the bleeding comes first.

## Stabilize (before finding the root cause)
Pick the safest mitigation, in this order: roll back the last change; turn off the faulty feature flag or job; scale or restart if it is resource exhaustion; fail over; show a maintenance message. Rollback, restart and deploy are user actions: propose, get the go-ahead, then do or guide.

## Find the cause
Use `references/debugging.md`. Read logs by narrow time window and error text, not whole files. Compare a working request with a failing one. Check the boring things (expired secret, full disk, wrong environment variable, quota, DNS, time zone). Write down what you ruled out.

## Fix and verify
Smallest safe fix. Show the original failing behavior and the new behavior. Watch the real signal (error rate, the page, the job output), not only your own test. Keep the temporary mitigation until the real fix is proven.

## After (when the fire is out)
Write a short blameless note: **What happened, impact, timeline, root cause, what fixed it, what we will change** (a test, an alert, a check, a safeguard). Do not name or blame a person. Offer to add the missing guard or alert as a small follow-up task.

## Security incidents
Exposed secret or data: rotate the credential first, limit access, preserve logs, tell the user plainly what may be affected. Do not delete evidence. Do not publish details publicly.
