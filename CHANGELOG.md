# Changelog

## 3.0.0
**Humanization**
- New `references/humanization.md`: natural colleague voice, AI tells to avoid, calibrated confidence, how to write commit messages, PR text, comments and docs. Includes a hard honesty boundary: human tone, never human claims.
- `/he-humanize`, `/he-pr`, and `scripts/humanize-lint.js` (flags AI-sounding patterns with line numbers; usable in CI).
- Voice rule is injected at every session start (switch off with `"voice": "off"`).

**Senior judgment**
- `references/senior-instincts.md` (one-way doors, boring first, Chesterton's fence, blast radius). Every plan now names its rollback and a pre-mortem.
- New references: testing, refactoring-legacy, security-review, incident-response.
- 3 read-only helper agents: `he-reviewer`, `he-debugger`, `he-security`.
- New commands: `/he-verify`, `/he-pr`, `/he-decide`, `/he-learn`, `/he-humanize` (19 in total).

**Hooks**
- HEADROOM guard: whole-file reads of lockfiles, `node_modules`, `dist`, minified files and files over 400 KB are stopped unless ranged.
- New dependencies need confirmation (npm, pnpm, yarn, bun, pip, uv, poetry, cargo, go, gem, composer).
- Protected paths (CI workflows, migrations, infra, production env) ask before edits; fully configurable.
- Custom rules: `extraRules` in the config. Optional audit log with secrets redacted.
- Checks registry: `.claude/checks.json` (from `/he-verify`) teaches the evidence check your project's real commands.
- End-of-turn warning for leftover `console.log`, `debugger`, `.only` and similar in files edited this turn.
- Session start points to the checks file and lessons file when present; `"language"` setting (for example `hinglish`).

**Distribution**
- Claude Code plugin build (`node scripts/build-plugin.js`) and marketplace file.
- GitHub-ready: LICENSE, CONTRIBUTING, SECURITY, issue and PR templates, CI on Linux, macOS and Windows with Node 18, 20, 22.
- `--minimal` and `--language` installer options. Hinglish quick start.

## 2.0.0
Guided installer, 14 slash commands, profiles, prompt/loop/context references, command unwrapping, stronger evidence check.

## 1.0.0
First release: skill, four hooks, installer.
