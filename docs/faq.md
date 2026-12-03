# FAQ

**Does it make Claude 100% reliable?**
No tool can. Hooks check what a machine can check. Judgment comes from the skill and can slip. Read the diff before you ship.

**Is it a sandbox?**
No. The guard matches patterns, so a determined or creative command can get past it. Use Claude Code permission rules or a container when you need hard isolation.

**Will it slow Claude down?**
A hook call takes tens of milliseconds on a normal laptop. The larger effect is fewer wasted tokens: no whole lockfiles, no re-exploring the project every session.

**Why does it ask me before running the full test suite?**
Full suites are slow and burn tokens on output nobody reads. The default policy is: targeted tests are fine, the full suite only when you ask. Set `"fullTests": "allow"` if you prefer otherwise.

**It blocked something I really want. What now?**
Read the reason in the prompt. For an `ask`, say yes. For a `deny`, change the rule in `.claude/human-engineer.json`, or run the command yourself in a terminal. If you think the rule is wrong, open an issue with the command.

**Will it pretend to be human?**
No. The voice is natural and direct, but it never claims to be a person and never invents personal experience. If you ask, it says it is an AI.

**Does it work on Windows?**
It is written for Windows, macOS and Linux, hooks start with a hidden window, and CI runs the tests on all three. The author has not run it on Windows by hand yet. Please report what you find.

**Does it send my code anywhere?**
No. The hooks read the planned action from Claude Code, decide locally, and write nothing outside your project. The optional audit log stays in `.claude/` and redacts secrets.

**How do I remove it?**
`node install.js --uninstall`. It removes only what it added and keeps your other settings.

**How is this different from a long CLAUDE.md?**
A CLAUDE.md is advice that loads into every session and can be ignored. Here the always-on part is short, the playbook loads only when needed, and the hooks enforce rules outside the model.

**Can I use it with a team?**
Yes. Commit `.claude/` (skill, commands, agents, hook, `settings.json`) so everyone gets the same guard. Keep `.claude/settings.local.json` and `.claude/he-audit.log` out of git.
