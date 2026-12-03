'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { install } = require('../install.js');

const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'he-inst-'));
const read = (p) => fs.readFileSync(p, 'utf8');
const ours = (s) => JSON.stringify(s).includes('hooks/human-engineer/he-hook.js');

function seedProject() {
  const dir = tmp();
  fs.mkdirSync(path.join(dir, '.claude'), { recursive: true });
  const original = {
    permissions: { allow: ['Bash(ls)'] },
    hooks: { PreToolUse: [{ matcher: 'Bash', hooks: [{ type: 'command', command: 'echo mine' }] }] }
  };
  fs.writeFileSync(path.join(dir, '.claude', 'settings.json'), JSON.stringify(original, null, 2));
  fs.writeFileSync(path.join(dir, 'CLAUDE.md'), '# My project\nKeep this line.\n');
  return { dir, original };
}

test('install keeps existing settings and adds ours', () => {
  const { dir, original } = seedProject();
  install({ project: dir, quiet: true });
  const s = JSON.parse(read(path.join(dir, '.claude', 'settings.json')));
  assert.deepStrictEqual(s.permissions, original.permissions);
  assert.ok(s.hooks.PreToolUse.some((e) => e.hooks[0].command === 'echo mine'), 'user hook kept');
  assert.ok(s.hooks.PreToolUse.some(ours));
  for (const ev of ['SessionStart', 'PreToolUse', 'PostToolUse', 'Stop']) assert.ok(s.hooks[ev].some(ours), ev);
  assert.ok(fs.existsSync(path.join(dir, '.claude', 'skills', 'human-engineer', 'SKILL.md')));
  assert.ok(fs.existsSync(path.join(dir, '.claude', 'skills', 'human-engineer', 'references', 'debugging.md')));
  assert.ok(fs.existsSync(path.join(dir, '.claude', 'hooks', 'human-engineer', 'he-hook.js')));
  assert.ok(fs.readdirSync(path.join(dir, '.claude')).some((f) => f.startsWith('settings.json.bak-')), 'backup made');
  const md = read(path.join(dir, 'CLAUDE.md'));
  assert.match(md, /Keep this line\./);
  assert.match(md, /human-engineer:start/);
});

test('install is idempotent', () => {
  const { dir } = seedProject();
  install({ project: dir, quiet: true });
  const s1 = read(path.join(dir, '.claude', 'settings.json'));
  const m1 = read(path.join(dir, 'CLAUDE.md'));
  install({ project: dir, quiet: true });
  assert.strictEqual(read(path.join(dir, '.claude', 'settings.json')), s1);
  assert.strictEqual(read(path.join(dir, 'CLAUDE.md')), m1);
  assert.strictEqual((m1.match(/human-engineer:start/g) || []).length, 1);
});

test('uninstall restores original settings and CLAUDE.md', () => {
  const { dir, original } = seedProject();
  install({ project: dir, quiet: true });
  install({ project: dir, uninstall: true, quiet: true });
  assert.deepStrictEqual(JSON.parse(read(path.join(dir, '.claude', 'settings.json'))), original);
  assert.ok(!fs.existsSync(path.join(dir, '.claude', 'skills', 'human-engineer')));
  assert.ok(!fs.existsSync(path.join(dir, '.claude', 'hooks', 'human-engineer')));
  const md = read(path.join(dir, 'CLAUDE.md'));
  assert.doesNotMatch(md, /human-engineer/);
  assert.match(md, /Keep this line\./);
});

test('fresh project without settings or CLAUDE.md', () => {
  const dir = tmp();
  install({ project: dir, quiet: true });
  assert.ok(ours(JSON.parse(read(path.join(dir, '.claude', 'settings.json')))));
  assert.match(read(path.join(dir, 'CLAUDE.md')), /PONYTAIL/);
});

test('invalid settings.json aborts without changes', () => {
  const dir = tmp();
  fs.mkdirSync(path.join(dir, '.claude'));
  const p = path.join(dir, '.claude', 'settings.json');
  fs.writeFileSync(p, '{ not json');
  assert.throws(() => install({ project: dir, quiet: true }), /Cannot parse/);
  assert.strictEqual(read(p), '{ not json');
  assert.ok(!fs.existsSync(path.join(dir, '.claude', 'skills')));
});

test('dry run writes nothing', () => {
  const dir = tmp();
  install({ project: dir, dryRun: true, quiet: true });
  assert.deepStrictEqual(fs.readdirSync(dir), []);
});

test('user-level install uses absolute forward-slash path', () => {
  const home = tmp();
  install({ user: true, home, quiet: true });
  const s = JSON.parse(read(path.join(home, '.claude', 'settings.json')));
  const cmd = s.hooks.PreToolUse[0].hooks[0].command;
  assert.match(cmd, /^node "/);
  assert.ok(!cmd.includes('\\'));
  assert.ok(cmd.includes(home.replace(/\\/g, '/')));
  assert.ok(fs.existsSync(path.join(home, '.claude', 'CLAUDE.md')));
});

test('installed hook script runs from the installed location', () => {
  const dir = tmp();
  install({ project: dir, quiet: true });
  const cp = require('child_process');
  const r = cp.spawnSync(process.execPath, [path.join(dir, '.claude', 'hooks', 'human-engineer', 'he-hook.js'), 'session'],
    { input: '{}', encoding: 'utf8' });
  assert.strictEqual(r.status, 0);
  assert.match(r.stdout, /PONYTAIL/);
});
