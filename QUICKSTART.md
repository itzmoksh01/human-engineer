# Quick start (no coding knowledge needed)

## Step 1: Install (2 minutes)
**Windows:** double-click `INSTALL-Windows.bat`. When it asks, drag your project folder into the window and press Enter.
**Mac / Linux:** open Terminal, type `sh ` (with a space), drag `install-mac-linux.sh` into the window, press Enter, then drag your project folder in and press Enter.
Need Node.js first? Download the "LTS" version from nodejs.org, install it, then try again.

Leave the folder empty and press Enter to install for **all** your projects.

## Step 2: Restart Claude Code, then type
```
/he-doctor
```
It tells you in plain words if everything works.

## Step 3: Use it
Just describe what you want:
```
/he add a contact form to my website
```
That is all. Claude will look at your project, make a short plan, build in small steps, check its own work, and finish with a short report ending in **NEXT FOR YOU** (1-3 simple steps for you).

## The commands you will actually use
| Type this | When |
|---|---|
| `/he <what you want>` | Anything. Start here |
| `/he-start <rough idea>` | You are not sure what you want. Claude asks 2-3 easy questions, then shows a plan to approve |
| `/he-fix <error or problem>` | Something is broken. Paste the error |
| `/he-plan <what you want>` | You want to see the plan and options first. Nothing is changed |
| `/he-explain <file or error>` | You want it explained in simple words |
| `/he-review` | Check the changes before you use them |
| `/he-auto <goal>` | Let Claude work through several steps on its own. It stops by itself if stuck or if something risky comes up |
| `/he-ship` | You are about to publish. It checks, but never publishes by itself |
| `/he-pr` | Writes the commit message and PR text in a natural voice. It does not commit |
| `/he-humanize <text>` | Makes any text sound clear and natural |
| `/he-verify` | Finds and saves your project's real check commands |
| `/he-learn` | Saves a lesson so the same mistake does not repeat |
| `/he-checkpoint` then later `/he-resume` | Save your place and continue tomorrow |
| `/he-doctor` | Is it installed correctly? |

## What it protects you from
- Dangerous commands (deleting everything, force-pushing, deploying) always ask you first.
- Passwords and API keys are blocked from being written into code files.
- Claude cannot say "all tests pass" unless a check really ran after its last change.
- Broken files are caught right after every edit.
- Huge lockfiles and `node_modules` are not read whole, which saves tokens.
- New packages need your OK first.

## If it asks you a question
You will sometimes see a confirmation box. Read the one-line reason. Say **Yes** if you asked for that thing, **No** if you did not. When unsure, say No and ask Claude "why do you need this?".

## Change how strict it is
Open `.claude/human-engineer.json` and set the profile:
- `"profile": "beginner"` plain words, strictest checks
- `"profile": "balanced"` default
- `"profile": "pro"` short messages for experienced developers
- `"language": "hinglish"` replies in Hinglish. Hindi-speaking? Read `QUICKSTART.hi.md`.

## Remove it
`node install.js --uninstall` (in the same folder you installed from). Your own settings stay.
