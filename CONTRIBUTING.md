# Contributing

Thanks for helping. This project has a few principles; please keep them.

1. **Zero dependencies.** Node 18+ standard library only.
2. **Fail open.** A hook must never wedge a session. Internal errors mean "do nothing", not "block".
3. **Honest claims.** Do not write that something is verified unless a test or command shows it. Say what was not tested.
4. **Small and reversible.** One change per pull request, with a test. Installer changes must stay idempotent and uninstallable.
5. **Plain language.** Docs should be readable by a non-coder. Run `node scripts/humanize-lint.js README.md QUICKSTART.md` before you push.

## Run the tests
```
npm test
```
CI runs the same on Linux, macOS and Windows, Node 18, 20 and 22.

## Add or change a hook rule
Edit `hooks/he-hook.js`. Add the pattern, a plain reason, and tests in `tests/` for: one case that must be caught, one near-miss that must pass, and one wrapped variant (for example inside `bash -c`).

## Add a slash command or agent
Add a short markdown file in `commands/` or `agents/` with `description` frontmatter. Keep commands under 40 lines. Point to a reference instead of repeating it. Update the counts in the README and `tests/install-v2.test.js`.

## Rebuild the plugin
```
node scripts/build-plugin.js
```
Commit the regenerated `plugin/` and `.claude-plugin/marketplace.json`. CI fails if they are out of date.

## Report a bug
Use the bug template and include the output of `/he-doctor` (or `node install.js --doctor`) and your operating system.
