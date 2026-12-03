#!/usr/bin/env node
/**
 * Point the project at a different GitHub owner or repository name.
 *   node scripts/set-repo.js <owner/repo>
 * Rewrites links, badges, the CODEOWNERS line and package.json, then rebuilds the plugin and the docs site.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const cp = require('child_process');

const ROOT = path.join(__dirname, '..');
const target = process.argv[2];
if (!target || !/^[A-Za-z0-9-]+\/[A-Za-z0-9._-]+$/.test(target)) { console.error('Usage: node scripts/set-repo.js <owner/repo>'); process.exit(2); }
const [owner, repo] = target.split('/');
const OLD_OWNER = 'itzmoksh01', OLD_REPO = 'human-engineer';

const SKIP = new Set(['.git', 'node_modules', 'plugin']);
const TEXT = /\.(md|json|yml|yaml|html|js|sh|ps1|txt|cff)$|^(LICENSE|CODEOWNERS)$/;
let changed = 0;
(function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) { walk(p); continue; }
    if (!TEXT.test(name) || /^set-repo\.js$/.test(name) || /\.test\.js$/.test(name)) continue;
    const before = fs.readFileSync(p, 'utf8');
    const after = before
      .split(`${OLD_OWNER}.github.io/${OLD_REPO}`).join(`${owner}.github.io/${repo}`)
      .split(`${OLD_OWNER}/${OLD_REPO}`).join(`${owner}/${repo}`)
      .split(`@${OLD_OWNER}`).join(`@${owner}`)
      .split(`copyright (c) 2026 ${OLD_OWNER}`).join(`copyright (c) 2026 ${owner}`)
      .split(`Copyright (c) 2026 ${OLD_OWNER}`).join(`Copyright (c) 2026 ${owner}`);
    if (after !== before) { fs.writeFileSync(p, after); changed++; }
  }
})(ROOT);
const pkgPath = path.join(ROOT, 'package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
pkg.author = owner;
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
console.log(`Updated ${changed} file(s) to ${owner}/${repo}.`);
if (process.argv.includes('--no-rebuild')) process.exit(0);
for (const s of ['build-plugin.js', 'build-docs.js']) cp.spawnSync(process.execPath, [path.join(__dirname, s)], { stdio: 'inherit' });
