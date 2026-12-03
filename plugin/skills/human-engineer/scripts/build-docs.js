#!/usr/bin/env node
/**
 * Builds the GitHub Pages site: docs/index.html from docs/index.template.html.
 * The page embeds the real hooks/he-hook.js and scripts/humanize-lint.js so the playground runs the actual code,
 * and it lists the slash commands straight from the commands/ folder.   node scripts/build-docs.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), 'utf8');
const pkg = JSON.parse(read('package.json'));
const repo = (pkg.repository && pkg.repository.url || '').replace(/^.*github\.com\//, '').replace(/\.git$/, '') || 'itzmoksh01/human-engineer';

const jsonScript = (v) => JSON.stringify(v).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
const commands = fs.readdirSync(path.join(ROOT, 'commands')).filter((f) => f.endsWith('.md')).sort().map((f) => {
  const t = read('commands', f);
  const d = /^description: (.+)$/m.exec(t), h = /^argument-hint: (.+)$/m.exec(t);
  return { name: f.replace('.md', ''), description: d ? d[1].trim() : '', hint: h ? h[1].trim() : '' };
}).sort((a, b) => (a.name === 'he' ? -1 : b.name === 'he' ? 1 : a.name.localeCompare(b.name)));

let html = read('docs', 'index.template.html');
const fill = (k, v) => { html = html.split(k).join(v); };
fill('__VERSION__', pkg.version);
fill('__REPO__', repo);
fill('__HOOK_SRC__', jsonScript(read('hooks', 'he-hook.js')));
fill('__LINT_SRC__', jsonScript(read('scripts', 'humanize-lint.js')));
fill('__COMMANDS__', jsonScript(commands));

fs.mkdirSync(path.join(ROOT, 'docs', 'assets'), { recursive: true });
for (const f of ['logo.svg', 'banner.svg', 'demo.svg', 'social-preview.png']) fs.copyFileSync(path.join(ROOT, 'assets', f), path.join(ROOT, 'docs', 'assets', f));
fs.writeFileSync(path.join(ROOT, 'docs', 'index.html'), html);
fs.writeFileSync(path.join(ROOT, 'docs', '.nojekyll'), '');
console.log('docs/index.html written: ' + Math.round(html.length / 1024) + ' KB, ' + commands.length + ' commands, repo ' + repo);
