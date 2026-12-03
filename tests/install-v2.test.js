'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const cp = require('child_process');
const { install } = require('../install.js');

const ROOT = path.join(__dirname, '..');
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'he-i2-'));
const read = (p) => fs.readFileSync(p, 'utf8');
const SRC_CMDS = fs.readdirSync(path.join(ROOT, 'commands')).filter((f) => f.endsWith('.md'));

test("19 commands ship, each with description frontmatter", () => {
  assert.strictEqual(SRC_CMDS.length, 19);
  for (const f of SRC_CMDS) {
    const t = read(path.join(ROOT, 'commands', f));
    assert.match(t, /^---\ndescription: .+\n/, f);
    assert.ok(t.split('\n').length < 40, f + ' should stay short');
  }
  assert.ok(SRC_CMDS.includes('he.md'));
});

test('install copies commands with marker; uninstall removes only ours', () => {
  const dir = tmp();
  fs.mkdirSync(path.join(dir, '.claude', 'commands'), { recursive: true });
  fs.writeFileSync(path.join(dir, '.claude', 'commands', 'mine.md'), 'my own command');
  install({ project: dir, quiet: true });
  for (const f of SRC_CMDS) assert.match(read(path.join(dir, '.claude', 'commands', f)), /human-engineer:cmd/);
  install({ project: dir, uninstall: true, quiet: true });
  assert.ok(fs.existsSync(path.join(dir, '.claude', 'commands', 'mine.md')), 'user command kept');
  for (const f of SRC_CMDS) assert.ok(!fs.existsSync(path.join(dir, '.claude', 'commands', f)), f + ' removed');
});

test('existing unmarked he.md is backed up, not lost', () => {
  const dir = tmp();
  fs.mkdirSync(path.join(dir, '.claude', 'commands'), { recursive: true });
  fs.writeFileSync(path.join(dir, '.claude', 'commands', 'he.md'), 'USER VERSION');
  install({ project: dir, quiet: true });
  const files = fs.readdirSync(path.join(dir, '.claude', 'commands'));
  const bak = files.find((f) => f.startsWith('he.md.bak-'));
  assert.ok(bak); assert.strictEqual(read(path.join(dir, '.claude', 'commands', bak)), 'USER VERSION');
});

test('profile is written, updated, and preserved with other keys', () => {
  const dir = tmp();
  install({ project: dir, profile: 'beginner', quiet: true });
  const cfgPath = path.join(dir, '.claude', 'human-engineer.json');
  assert.strictEqual(JSON.parse(read(cfgPath)).profile, 'beginner');
  fs.writeFileSync(cfgPath, JSON.stringify({ profile: 'beginner', fullTests: 'allow' }));
  install({ project: dir, profile: 'pro', quiet: true });
  assert.deepStrictEqual(JSON.parse(read(cfgPath)), { profile: 'pro', fullTests: 'allow' });
  install({ project: dir, uninstall: true, quiet: true });
  assert.ok(fs.existsSync(cfgPath), 'config with custom keys is kept on uninstall');
});

test('profile-only config is removed on uninstall; default is balanced', () => {
  const dir = tmp();
  install({ project: dir, quiet: true });
  const cfgPath = path.join(dir, '.claude', 'human-engineer.json');
  assert.strictEqual(JSON.parse(read(cfgPath)).profile, 'balanced');
  install({ project: dir, uninstall: true, quiet: true });
  assert.ok(!fs.existsSync(cfgPath));
});

test('unknown profile is rejected before writing anything', () => {
  const dir = tmp();
  assert.throws(() => install({ project: dir, profile: 'wizard', quiet: true }), /Unknown profile/);
  assert.deepStrictEqual(fs.readdirSync(dir), []);
});

test('CLI --yes works non-interactively and runs the self-check', () => {
  const dir = tmp();
  const r = cp.spawnSync(process.execPath, [path.join(ROOT, 'install.js'), '--yes', '--profile', 'beginner'],
    { cwd: dir, encoding: 'utf8', env: Object.assign({}, process.env, { HOME: dir, USERPROFILE: dir }) });
  assert.strictEqual(r.status, 0, r.stderr);
  assert.match(r.stdout, /Self-check/);
  assert.match(r.stdout, /All good/);
  assert.match(r.stdout, /Hooks are registered/);
});

test('CLI --doctor on a folder with nothing installed says so and fails', () => {
  const dir = tmp();
  const r = cp.spawnSync(process.execPath, [path.join(ROOT, 'install.js'), '--doctor'],
    { cwd: dir, encoding: 'utf8', env: Object.assign({}, process.env, { HOME: dir, USERPROFILE: dir }) });
  assert.match(r.stdout, /NOT registered/);
  assert.notStrictEqual(r.status, 0);
});

test('CLI --help prints usage', () => {
  const r = cp.spawnSync(process.execPath, [path.join(ROOT, 'install.js'), '--help'], { encoding: 'utf8' });
  assert.match(r.stdout, /guided install/);
});

test('mac/linux launcher installs into a dragged folder', { skip: process.platform === 'win32' }, () => {
  const dir = tmp();
  const r = cp.spawnSync('sh', [path.join(ROOT, 'install-mac-linux.sh')], {
    input: `'${dir}'\n`, encoding: 'utf8', env: Object.assign({}, process.env, { HOME: dir, USERPROFILE: dir })
  });
  assert.ok(fs.existsSync(path.join(dir, '.claude', 'skills', 'human-engineer', 'SKILL.md')), r.stdout + r.stderr);
});

test('skill and references are all present and linked from SKILL.md', () => {
  const skill = read(path.join(ROOT, 'SKILL.md'));
  assert.ok(skill.split('\n').length < 200);
  for (const f of fs.readdirSync(path.join(ROOT, 'references'))) assert.ok(skill.includes('references/' + f), f + ' not linked');
  assert.match(skill, /^---\nname: human-engineer\ndescription: /);
});

test('slash commands only reference files that exist', () => {
  const refs = new Set(fs.readdirSync(path.join(ROOT, 'references')));
  for (const f of SRC_CMDS) {
    for (const m of read(path.join(ROOT, 'commands', f)).matchAll(/references\/([\w-]+\.md)/g)) assert.ok(refs.has(m[1]), f + ' -> ' + m[1]);
  }
});
