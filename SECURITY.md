# Security policy

## What this project is
Hooks that add confirmations and blocks around risky actions in Claude Code. They are a **seatbelt, not a sandbox**: regex-based matching cannot see every disguised command. For hard isolation use Claude Code permission rules or a container.

## Report a vulnerability
Please report privately (GitHub "Report a vulnerability" on the Security tab) instead of opening a public issue. Include steps to reproduce and the version (`node install.js --doctor` prints it). We aim to acknowledge within 7 days.

## In scope
A command or file write that should be blocked or confirmed but passes; a way for the hook to leak a secret (for example into the audit log); a way for the installer to damage a user's existing settings.

## Out of scope
Anything that requires the user to disable the hooks first; model behavior that no hook can observe.
