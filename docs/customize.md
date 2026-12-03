# Settings reference

Settings live in `.claude/human-engineer.json` in your project, or `~/.claude/human-engineer.json` for every project. The project file wins. Anything you set explicitly beats the profile.

## Profiles

| Profile | Good for | Differences |
|---|---|---|
| `beginner` | New to coding | Plain-language reminder, stricter proof check ("fixed", "works", "done" also need proof) |
| `balanced` | Most people (default) | Test, build and lint claims need proof |
| `pro` | Experienced developers | Short reminder |

## All keys

| Key | Values | Default | Meaning |
|---|---|---|---|
| `profile` | `beginner`, `balanced`, `pro` | `balanced` | Preset for the keys below |
| `language` | `auto`, `hinglish`, `hindi`, `english`, any name | `auto` | Reply language |
| `voice` | `human`, `off` | `human` | Natural-voice rule in the session reminder |
| `reminder` | `full`, `short`, `false` | `full` | Size of the session-start reminder |
| `fullTests` | `ask`, `deny`, `allow` | `ask` | Whole test suite |
| `gitWrite` | `ask`, `deny`, `allow` | `ask` | `git commit`, `git push`, `gh pr create` |
| `deploy` | `ask`, `deny`, `allow` | `ask` | Publish, deploy, apply |
| `destructive` | `ask`, `deny`, `allow` | `ask` | `reset --hard`, force push, destructive SQL, risky deletes |
| `envRead` | `ask`, `deny`, `allow` | `ask` | Reading `.env`, dumping the environment |
| `newDeps` | `ask`, `deny`, `allow` | `ask` | Adding a new package |
| `bulkyReads` | `ask`, `deny`, `allow` | `deny` | Whole-file reads of lockfiles, `node_modules`, `dist`, minified files, files over 400 KB |
| `testWeakening` | `ask`, `deny`, `allow` | `ask` | Adding skip or xfail to a test |
| `tamper` | `ask`, `deny`, `allow` | `ask` | Editing hooks, settings or `.git` |
| `protectedPolicy` | `ask`, `deny`, `allow` | `ask` | Edits under `protectedPaths` |
| `protectedPaths` | list of regex strings | CI workflows, migrations, infra, production env | Replaces the default list |
| `extraRules` | list of rule objects | none | Your own shell rules |
| `secretScan` | true, false | true | Block real-looking secrets written into files |
| `syntaxCheck` | true, false | true | Syntax check after each edit |
| `evidenceCheck` | true, false | true | Proof check on "tests pass" claims |
| `evidenceStrict` | true, false | false | Also gate "fixed", "works", "done" after edits |
| `plainLanguage` | true, false | false | Ask for no jargon |
| `leftovers` | `warn`, `block`, `off` | `warn` | Leftover `console.log`, `debugger`, `.only` in files edited this turn |
| `audit` | true, false | false | Write ask and deny decisions to `.claude/he-audit.log` (secrets redacted) |

## Examples

Never touch the production database, and ask before editing payment code:

```json
{
  "extraRules": [
    { "match": "prod-db", "policy": "deny", "reason": "Never touch prod-db" }
  ],
  "protectedPaths": ["(^|/)payments/", "(^|/)migrations/"]
}
```

Allow the full test suite for one session without editing any file:

```bash
HE_FULL_TESTS=allow claude
```

## The checks file

`/he-verify` writes `.claude/checks.json`:

```json
{
  "typecheck": "npx tsc --noEmit",
  "lint": "npx eslint",
  "build": "npm run build",
  "test_targeted": "npx jest <file>",
  "test_full": "npm test"
}
```

The proof check treats these commands as real evidence, and `test_full` is treated as a full-suite run.

## Other files the tools use

| File | Written by | Purpose |
|---|---|---|
| `.claude/project-map.md` | `/he-map` | Short project map, read at session start |
| `.claude/current-task.md` | `/he-checkpoint` | Resume note |
| `.claude/lessons.md` | `/he-learn` | Lessons from mistakes |
| `.claude/he-audit.log` | the guard, if `audit` is on | Decisions, secrets redacted |
