# Roadmap

This is a plan, not a promise. Priorities change when people tell us what hurts.

## Next
- Verify the plugin build in a live Claude Code and fix whatever the validator finds.
- Windows hardening from real reports: path edge cases, antivirus prompts, PowerShell variants of risky commands.
- A `--check` mode for CI: run the guard against a list of commands and fail on regressions.
- More stack notes: Django, Laravel, Spring, Rails, Flutter, Unity.

## Later
- Translations of the quick start (Hindi script, Spanish, Portuguese, Indonesian).
- A small "rules gallery": community `extraRules` and `protectedPaths` for common setups.
- Optional stricter shell parsing for heredocs and process substitution.
- Measure the real token savings on a few open-source repos and publish the method and numbers.

## Not planned
- Telemetry of any kind.
- Calling a model from a hook. Hooks stay fast, free and deterministic.
- Auto-commit or auto-deploy.

## Good first issues
- Add a stack playbook to `references/stack-playbooks.md` for a stack you know well.
- Add test cases for a risky command you have seen in the wild (one caught, one near-miss, one wrapped).
- Translate `QUICKSTART.md` into your language.
- Try the install on your OS and report what felt confusing.
- Improve a command in `commands/`: shorter, clearer, same behavior.
