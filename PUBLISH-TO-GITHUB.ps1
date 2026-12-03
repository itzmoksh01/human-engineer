# Publish this project to GitHub with the GitHub CLI (gh). Prints every command before it runs.
# Usage (PowerShell):  .\PUBLISH-TO-GITHUB.ps1            or   .\PUBLISH-TO-GITHUB.ps1 -Repo my-name -Private
# It never asks for or stores a token: it uses whatever `gh auth login` already set up.
param(
  [string]$Repo = "human-engineer",
  [switch]$Private
)
$ErrorActionPreference = "Stop"
Set-Location -Path $PSScriptRoot

function Need($cmd, $hint) {
  if (-not (Get-Command $cmd -ErrorAction SilentlyContinue)) { Write-Host "Missing: $cmd. $hint"; exit 1 }
}
function Run {
  Write-Host ("+ " + ($args -join " "))
  $exe = $args[0]
  $rest = @()
  if ($args.Count -gt 1) { $rest = $args[1..($args.Count - 1)] }
  & $exe @rest
  if ($LASTEXITCODE -ne 0) { throw "Command failed: $($args -join ' ')" }
}

Need git "Install it from https://git-scm.com"
Need gh "Install it from https://cli.github.com, then run: gh auth login"
Need node "Install Node 18+ from https://nodejs.org"
gh auth status *> $null
if ($LASTEXITCODE -ne 0) { Write-Host "You are not logged in. Run: gh auth login"; exit 1 }

$Owner = (gh api user -q .login).Trim()
$Version = (node -p "require('./package.json').version").Trim()
$Vis = if ($Private) { "--private" } else { "--public" }
$Desc = 'Make Claude Code work like a careful senior engineer: safety hooks, proof before "done", 19 slash commands, 3 review agents. Zero dependencies. For coders and non-coders.'
Write-Host "Publishing as $Owner/$Repo (version $Version)"

if ("$Owner/$Repo" -ne "itzmoksh01/human-engineer") { Run node scripts/set-repo.js "$Owner/$Repo" }

Write-Host "Running the test suite first..."
Run npm test

if (-not (Test-Path ".git")) { Run git init -b main }
$gitName = (git config user.name); $gitMail = (git config user.email)
if (-not $gitName -or -not $gitMail) {
  Write-Host "Set your git identity first:"
  Write-Host '  git config --global user.name "Your Name"'
  Write-Host '  git config --global user.email "you@example.com"'
  exit 1
}
Run git add -A
git diff --cached --quiet
if ($LASTEXITCODE -ne 0) { Run git commit -m "Initial release: human-engineer v$Version" }

gh repo view "$Owner/$Repo" *> $null
if ($LASTEXITCODE -eq 0) {
  Write-Host "Repository already exists. Adding it as remote and pushing."
  git remote get-url origin *> $null
  if ($LASTEXITCODE -ne 0) { Run git remote add origin "https://github.com/$Owner/$Repo.git" }
  Run git push -u origin main
} else {
  Run gh repo create "$Owner/$Repo" $Vis --description $Desc --homepage "https://$Owner.github.io/$Repo/" --source . --remote origin --push
}

Write-Host "Setting topics and features..."
$topics = "claude-code","claude","ai-coding","hooks","guardrails","prompt-engineering","context-engineering","developer-tools","safety","skills","slash-commands","nodejs"
$edit = @("repo","edit","$Owner/$Repo","--enable-issues","--enable-discussions","--delete-branch-on-merge")
foreach ($t in $topics) { $edit += @("--add-topic",$t) }
try { Run gh @edit } catch { Write-Host "Could not set some repository options. Set them in Settings." }

Write-Host "Turning on GitHub Pages (source: GitHub Actions)..."
gh api -X POST "repos/$Owner/$Repo/pages" -f build_type=workflow *> $null
if ($LASTEXITCODE -ne 0) { Write-Host "Pages may already be on, or needs a manual switch: Settings > Pages > Source: GitHub Actions." }

git rev-parse "v$Version" *> $null
if ($LASTEXITCODE -ne 0) { Run git tag -a "v$Version" -m "human-engineer v$Version" }
Run git push origin "v$Version"

Write-Host ""
Write-Host "Done. Three things only you can do:"
Write-Host "  1. Upload assets/social-preview.png at https://github.com/$Owner/$Repo/settings (Social preview)."
Write-Host "  2. Open https://github.com/$Owner/$Repo/actions and confirm CI is green on all three systems."
Write-Host "  3. Post the welcome message from docs/launch-kit.md in Discussions and pin it."
Write-Host "Site (after the Pages workflow finishes): https://$Owner.github.io/$Repo/"
