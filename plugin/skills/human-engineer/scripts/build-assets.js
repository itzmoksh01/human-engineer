#!/usr/bin/env node
/**
 * Builds assets/demo.svg: an animated terminal replay.
 * Every decision shown is produced by the real hook code (classify() and the Stop check), not typed by hand,
 * so the picture cannot drift from the behavior.   node scripts/build-assets.js
 */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const cp = require('child_process');
const { classify } = require('../hooks/he-hook.js');

const ROOT = path.join(__dirname, '..');
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const strip = (r) => String(r).replace(/^\[human-engineer\]\s*/, '');

function stopReason() {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'he-demo-'));
  const f = path.join(d, 't.jsonl');
  fs.writeFileSync(f, [
    { type: 'user', message: { role: 'user', content: 'fix the login bug' } },
    { type: 'assistant', message: { content: [{ type: 'text', text: 'Done. All tests pass.' }] } }
  ].map((l) => JSON.stringify(l)).join('\n'));
  const r = cp.spawnSync(process.execPath, [path.join(ROOT, 'hooks', 'he-hook.js'), 'stop'], { input: JSON.stringify({ cwd: d, transcript_path: f }), encoding: 'utf8' });
  return strip(JSON.parse(r.stdout).reason);
}

function wrap(text, n) {
  const out = []; let line = '';
  for (const w of String(text).split(/\s+/)) { if ((line + ' ' + w).trim().length > n) { out.push(line); line = w; } else line = (line + ' ' + w).trim(); }
  if (line) out.push(line); return out;
}

const scenes = [];
const c1 = classify('Bash', { command: 'git push --force origin main' });
scenes.push({ title: 'A risky command', who: 'Claude wants to run', cmd: 'git push --force origin main', verdict: c1.decision, reason: strip(c1.reason) });
const c2 = classify('Bash', { command: 'bash -c "rm -rf /"' });
scenes.push({ title: 'A command hiding inside another', who: 'Claude wants to run', cmd: 'bash -c "rm -rf /"', verdict: c2.decision, reason: strip(c2.reason) });
const c3 = classify('Write', { file_path: 'src/aws.js', content: 'const key = "AKIAABCDEFGHIJKLMNOP"' });
scenes.push({ p: '\u203a', title: 'A secret about to be saved', who: 'Claude wants to write', cmd: 'src/aws.js  <-  const key = "AKIA..."', verdict: c3.decision, reason: strip(c3.reason) });
scenes.push({ p: '\u203a', title: 'A claim with no proof', who: 'Claude says', cmd: '"Done. All tests pass."   (no test ran this turn)', verdict: 'block', reason: stopReason() });
const c5 = classify('Bash', { command: 'ls -la' });
scenes.push({ title: 'Normal work stays quiet', who: 'Claude wants to run', cmd: 'ls -la', verdict: c5.decision, reason: 'Normal commands pass without a prompt. No noise.' });

const COLORS = { ask: '#fbbf24', deny: '#f87171', block: '#f472b6', allow: '#4ade80' };
const LABEL = { ask: 'ASK YOU', deny: 'BLOCKED', block: 'SENT BACK', allow: 'ALLOWED' };
const SCENE = 5.2, N = scenes.length, T = SCENE * N;
const W = 900, H = 430;

let css = `.m{font-family:'JetBrains Mono','SF Mono',Consolas,'DejaVu Sans Mono',monospace}.s{font-family:Inter,'Segoe UI',system-ui,sans-serif}
.l{opacity:0}@media (prefers-reduced-motion:reduce){.l{animation:none!important;opacity:1}.scene:not(:first-of-type) .l{opacity:0}}`;
let body = '';
const pct = (t) => ((t / T) * 100).toFixed(2);
let k = 0;
function line(sceneIdx, offset, svg) {
  const start = sceneIdx * SCENE + offset, end = (sceneIdx + 1) * SCENE - 0.25;
  const id = 'k' + (k++);
  css += `@keyframes ${id}{0%,${pct(start)}%{opacity:0}${pct(start + 0.3)}%,${pct(end)}%{opacity:1}${pct(end + 0.2)}%,100%{opacity:0}}.${id}{animation:${id} ${T}s linear infinite}`;
  return svg.replace('class="l"', `class="l ${id}"`);
}

scenes.forEach((sc, i) => {
  let g = '<g class="scene">';
  g += line(i, 0.0, `<text class="l s" x="40" y="108" font-size="15" fill="#94a3b8" letter-spacing="1.2">${esc(sc.title.toUpperCase())}</text>`);
  g += line(i, 0.4, `<text class="l m" x="40" y="150" font-size="17" fill="#8b949e">${esc(sc.who)}</text>`);
  g += line(i, 0.8, `<text class="l m" x="40" y="186" font-size="20" fill="#e6edf3"><tspan fill="#5eead4">${esc(sc.p || '$')} </tspan>${esc(sc.cmd)}</text>`);
  const col = COLORS[sc.verdict];
  g += line(i, 1.8, `<g class="l"><rect x="40" y="218" width="${LABEL[sc.verdict].length * 12 + 28}" height="32" rx="16" fill="${col}" fill-opacity="0.16" stroke="${col}"/><text class="m" x="${40 + 14}" y="240" font-size="16" font-weight="700" fill="${col}">${LABEL[sc.verdict]}</text></g>`);
  const lines = wrap(sc.reason, 78);
  lines.slice(0, 5).forEach((ln, j) => { g += line(i, 2.6 + j * 0.25, `<text class="l m" x="40" y="${284 + j * 26}" font-size="16" fill="#c9d1d9">${esc(ln)}</text>`); });
  g += '</g>';
  body += g;
});
// progress dots
let dots = '';
scenes.forEach((_, i) => {
  const id = 'd' + i;
  const s = i * SCENE, e = (i + 1) * SCENE;
  css += `@keyframes ${id}{0%,${pct(s)}%{fill:#30363d}${pct(s + 0.01)}%,${pct(e)}%{fill:#5eead4}${(+pct(e) + 0.01).toFixed(2)}%,100%{fill:#30363d}}.${id}{fill:#30363d;animation:${id} ${T}s linear infinite}`;
  dots += `<circle class="${id}" cx="${W / 2 - (N - 1) * 11 + i * 22}" cy="${H - 22}" r="4.5"/>`;
});

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Animated replay of human-engineer asking before a force push, blocking a hidden rm -rf, blocking a saved secret, sending back an unproven test claim, and staying quiet on normal commands">
<style>${css}</style>
<rect width="${W}" height="${H}" rx="14" fill="#0d1117"/>
<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="none" stroke="#30363d"/>
<path d="M0 14a14 14 0 0 1 14-14h${W - 28}a14 14 0 0 1 14 14v34H0z" fill="#161b22"/>
<circle cx="26" cy="26" r="6" fill="#ff5f56"/><circle cx="46" cy="26" r="6" fill="#ffbd2e"/><circle cx="66" cy="26" r="6" fill="#27c93f"/>
<text class="m" x="${W / 2}" y="31" text-anchor="middle" font-size="14" fill="#8b949e">claude code  ·  human-engineer hooks</text>
${body}
${dots}
<text class="s" x="${W - 24}" y="${H - 18}" text-anchor="end" font-size="12" fill="#6e7681">replay of real hook output</text>
</svg>
`;
fs.mkdirSync(path.join(ROOT, 'assets'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'assets', 'demo.svg'), svg);
console.log('assets/demo.svg written (' + Math.round(svg.length / 1024) + ' KB, ' + scenes.length + ' scenes, ' + T.toFixed(1) + 's loop)');
