# Launch kit

Everything you need to put human-engineer on GitHub and tell people about it, without hype. Edit the wording to sound like you.

## 1. Repository settings

**Description** (paste into Settings, or `gh repo edit --description`):

> Make Claude Code work like a careful senior engineer: safety hooks, proof before "done", 19 slash commands, 3 review agents. Zero dependencies. For coders and non-coders.

**Website:** `https://itzmoksh01.github.io/human-engineer/`

**Topics:** `claude-code`, `claude`, `ai-coding`, `hooks`, `guardrails`, `prompt-engineering`, `context-engineering`, `developer-tools`, `safety`, `skills`, `slash-commands`, `nodejs`

**Social preview:** Settings, General, Social preview, upload `assets/social-preview.png` (1280 x 640). GitHub has no API for this, so it is a manual step.

**Features to switch on:** Issues, Discussions, Pages (source: GitHub Actions), "Automatically delete head branches".

**Branch protection** for `main` once CI is green: require the CI check, require pull requests, no force pushes.

## 2. Release notes for v3.0.0

> **human-engineer 3.0.0**
>
> Claude Code with a senior engineer's habits. It asks before risky actions, wants proof before it says "done", and writes in plain words.
>
> What is in it: a skill with 17 references, 19 slash commands, 3 read-only review agents, four hooks, a guided installer and a plugin build.
>
> New in 3.0: a natural-voice rule and `humanize-lint`, senior-judgment references (rollback, pre-mortem), a guard that sees through `bash -c` and friends, protection against wasteful whole-file reads, new-package confirmation, a proof check that only counts checks run after your last edit, and a browser playground that runs the real guard.
>
> Honest status: more than 240 automated tests, installer run end to end on Linux. Not yet field-tested across many live sessions, and the Windows and macOS runs depend on CI. Bug reports are very welcome.

## 3. Welcome post for GitHub Discussions

> **Welcome**
>
> I built human-engineer because Claude Code kept making the same few mistakes: saying tests passed without running them, reading giant lockfiles, force-pushing, saving keys into files. A prompt asks nicely. Hooks enforce.
>
> If you try it, I would love to hear three things: what it blocked that you wanted, what it let through that you did not, and anything that confused you during install. Share the command and your OS and I will look.

## 4. Announcement drafts

**Show HN**

Title: `Show HN: human-engineer, safety hooks and a playbook for Claude Code`

First comment:

> I use Claude Code a lot and kept hitting the same problems, so I wrote hooks that run outside the model. They ask before force-push or deploy, block secrets written into files, unwrap `bash -c` to find hidden deletes, stop whole-lockfile reads, and send Claude back when it claims "tests pass" with no check run after its last edit.
>
> There is also a skill and 19 slash commands for people who do not code, and a rule for plain, natural writing that never claims to be human.
>
> It is zero-dependency Node, MIT, and the site has a playground that runs the real guard in your browser. It is a seatbelt, not a sandbox, and I have not field-tested it across many live sessions yet. I would like to hear where it fails.

**Reddit (r/ClaudeAI or similar; read the rules first)**

> I made an open-source skill + hooks pack for Claude Code that tries to make it behave like a careful senior engineer. The part I care most about is that the rules run as hooks, so they are not just advice. Playground to try the guard in your browser: <link>. It is early and I would like honest feedback, especially from Windows users.

**LinkedIn**

> Open-sourcing a small project: human-engineer, a set of hooks, a skill and slash commands that make Claude Code ask before risky actions and show proof before it says "done". It also has a beginner mode with plain words. Zero dependencies, MIT. Honest status: well tested in simulation, not yet field-tested widely. Feedback welcome. <link>

**X, four short posts**

1. I open-sourced human-engineer: hooks + a playbook that make Claude Code work like a careful senior engineer.
2. It asks before force-push and deploys, blocks secrets saved into files, and sees through `bash -c "rm -rf /"`.
3. It will not accept "all tests pass" unless a check really ran after the last edit.
4. Try the real guard in your browser: <link>. Early version, feedback welcome.

## 5. Launch checklist

- [ ] `npm test` passes locally
- [ ] Run `PUBLISH-TO-GITHUB.ps1` (Windows) or `publish-to-github.sh`, or follow the manual steps below
- [ ] CI is green on all three operating systems
- [ ] Pages site is live and the playground works
- [ ] Social preview uploaded
- [ ] Release `v3.0.0` exists with the zip attached
- [ ] Discussions welcome post is up and pinned
- [ ] Three `good first issue` issues are open (see `ROADMAP.md`)
- [ ] You tried the install once on a clean folder and `/he-doctor` says all good
- [ ] Plugin validated: `claude plugin validate ./plugin`

### Manual publish, if you prefer not to use the script

```bash
git init -b main
git add -A
git commit -m "Initial release: human-engineer v3.0.0"
gh repo create itzmoksh01/human-engineer --public --source . --remote origin --push
git tag -a v3.0.0 -m "human-engineer v3.0.0"
git push origin v3.0.0
```

## 6. Labels worth creating

`bug`, `enhancement`, `good first issue`, `help wanted`, `docs`, `windows`, `macos`, `false positive` (guard blocked something it should not), `false negative` (guard missed something), `question`.

## 7. Habits that make a small project feel alive

- Answer the first issues within two days, even if the answer is "thanks, looking into it".
- Turn every false positive and false negative into a test before you fix it.
- Keep `CHANGELOG.md` current and tag releases.
- Say what is not done. People trust honest status more than polish.
- Credit related projects. The README already does.
- Share where it is welcome, follow each community's rules, and do not ask for stars.
