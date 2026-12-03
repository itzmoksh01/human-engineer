'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const cp = require('child_process');
const { install } = require('../install.js');

const ROOT = path.join(__dirname, '..');
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), 'utf8');
const ls = (...p) => fs.readdirSync(path.join(ROOT, ...p));
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'he-v3c-'));
const node = (args, opts) => cp.spawnSync(process.execPath, args, Object.assign({ encoding: 'utf8' }, opts || {}));
const envFor = (d) => Object.assign({}, process.env, { HOME: d, USERPROFILE: d });

// ------------------------------------------------ agents
test('3 helper agents with valid frontmatter and read-only tools', () => {
  const files = ls('agents').filter((f) => f.endsWith('.md'));
  assert.deepStrictEqual(files.sort(), ['he-debugger.md', 'he-reviewer.md', 'he-security.md']);
  for (const f of files) {
    const t = read('agents', f);
    const fm = /^---\nname: (.+)\ndescription: (.+)\ntools: (.+)\n---\n/.exec(t);
    assert.ok(fm, f + ' frontmatter');
    assert.strictEqual(fm[1], f.replace('.md', ''));
    const tools = fm[3].split(',').map((x) => x.trim());
    for (const forbidden of ['Edit', 'Write', 'MultiEdit', 'NotebookEdit']) assert.ok(!tools.includes(forbidden), f + ' must be read-only');
    assert.match(t, /read-only|Read-only/i);
  }
});

// ------------------------------------------------ commands and references
test('new commands exist and are short', () => {
  for (const c of ['he-verify', 'he-pr', 'he-decide', 'he-learn', 'he-humanize']) {
    const t = read('commands', c + '.md');
    assert.match(t, /^---\ndescription: .+/);
    assert.ok(t.split('\n').length < 40, c);
  }
});
test('verify command writes the checks file the hook reads', () => {
  const t = read('commands', 'he-verify.md');
  for (const k of ['typecheck', 'lint', 'build', 'test_targeted', 'test_full']) assert.ok(t.includes(k), k);
  assert.match(t, /\.claude\/checks\.json/);
});
test('17 references, all linked from SKILL.md, skill under 200 lines', () => {
  const refs = ls('references');
  assert.strictEqual(refs.length, 17);
  const skill = read('SKILL.md');
  for (const f of refs) assert.ok(skill.includes('references/' + f), f);
  assert.ok(skill.split('\n').length < 200);
});
test('humanization keeps its honesty boundary', () => {
  const t = read('references', 'humanization.md');
  assert.match(t, /Human tone, never human claims/);
  assert.match(t, /say plainly you are an AI/);
  assert.match(t, /Do not invent personal experience|invent personal experience/);
  assert.match(read('SKILL.md'), /Never claim to be human/);
  assert.match(read('hooks', 'he-hook.js'), /Never claim to be human/);
});
test('skill mentions rollback and pre-mortem in the plan step', () => {
  const t = read('SKILL.md');
  assert.match(t, /\*\*Rollback\*\*/); assert.match(t, /\*\*Pre-mortem\*\*/);
});

// ------------------------------------------------ versions
test('version is consistent everywhere', () => {
  const v = JSON.parse(read('package.json')).version;
  assert.strictEqual(v, '3.0.0');
  assert.match(read('install.js'), new RegExp("VERSION = '" + v + "'"));
  assert.match(read('hooks', 'he-hook.js'), new RegExp("VERSION = '" + v + "'"));
  assert.match(read('CHANGELOG.md'), new RegExp('^# Changelog\\n\\n## ' + v.replace(/\./g, '\\.')));
});

// ------------------------------------------------ plugin build
test('plugin build matches the documented layout and is self-consistent', () => {
  const r = node([path.join(ROOT, 'scripts', 'build-plugin.js')]);
  assert.strictEqual(r.status, 0, r.stderr);
  const P = (...a) => path.join(ROOT, 'plugin', ...a);
  const pj = JSON.parse(fs.readFileSync(P('.claude-plugin', 'plugin.json'), 'utf8'));
  assert.strictEqual(pj.name, 'human-engineer'); assert.strictEqual(pj.version, '3.0.0');
  const hooks = JSON.parse(fs.readFileSync(P('hooks', 'hooks.json'), 'utf8')).hooks;
  assert.deepStrictEqual(Object.keys(hooks).sort(), ['PostToolUse', 'PreToolUse', 'SessionStart', 'Stop']);
  for (const ev of Object.keys(hooks)) {
    const c = hooks[ev][0].hooks[0].command;
    assert.match(c, /\$\{CLAUDE_PLUGIN_ROOT\}\/hooks\/he-hook\.js/);
  }
  assert.ok(fs.existsSync(P('hooks', 'he-hook.js')));
  assert.ok(fs.existsSync(P('skills', 'human-engineer', 'SKILL.md')));
  assert.strictEqual(fs.readdirSync(P('skills', 'human-engineer', 'references')).length, 17);
  assert.ok(fs.existsSync(P('skills', 'human-engineer', 'scripts', 'humanize-lint.js')));
  assert.ok(!fs.existsSync(P('skills', 'human-engineer', 'scripts', 'build-plugin.js')));
  assert.strictEqual(fs.readdirSync(P('commands')).length, 19);
  assert.strictEqual(fs.readdirSync(P('agents')).length, 3);
  assert.ok(!fs.existsSync(P('CLAUDE.md')), 'plugins cannot ship CLAUDE.md');
  const mk = JSON.parse(read('.claude-plugin', 'marketplace.json'));
  assert.strictEqual(mk.plugins[0].name, 'human-engineer'); assert.strictEqual(mk.plugins[0].source, './plugin');
  assert.ok(!read('plugin', 'commands', 'he.md').includes('human-engineer:cmd'), 'no installer marker in plugin files');
});
test('doctor passes when run from the plugin folder', () => {
  const d = tmp();
  const r = node([path.join(ROOT, 'plugin', 'hooks', 'he-hook.js'), 'doctor'], { cwd: d, env: envFor(d) });
  assert.match(r.stdout, /Hooks are registered \(plugin/);
  assert.match(r.stdout, /All good/, r.stdout);
});

// ------------------------------------------------ humanize-lint
const LINT = path.join(ROOT, 'scripts', 'humanize-lint.js');
test('lint flags AI tells with line numbers and exits 1', () => {
  const f = path.join(tmp(), 'x.md');
  fs.writeFileSync(f, 'Certainly! I would be happy to help.\nIt is important to note that this robust solution leverages synergy.\nHope this helps!\n');
  const r = node([LINT, f]);
  assert.strictEqual(r.status, 1);
  for (const m of [/:1: \[opener\]/, /:2: \[filler\]/, /:2: \[hype\]/, /:3: \[closer\]/]) assert.match(r.stdout, m);
});
test('lint passes plain human text', () => {
  const f = path.join(tmp(), 'ok.md');
  fs.writeFileSync(f, 'I changed the retry limit to 3 and ran node --check. I have not run it against the real API.\n');
  const r = node([LINT, f]); assert.strictEqual(r.status, 0); assert.match(r.stdout, /No AI tells/);
});
test('lint ignores fenced code unless asked, supports stdin, --json and --warn-only', () => {
  const f = path.join(tmp(), 'c.md');
  fs.writeFileSync(f, 'Plain sentence here.\n```\nconst robust = seamless();\n```\n');
  assert.strictEqual(node([LINT, f]).status, 0);
  assert.strictEqual(node([LINT, f, '--include-code']).status, 1);
  assert.strictEqual(node([LINT, '-'], { input: 'Great question! Here it is.' }).status, 1);
  const j = JSON.parse(node([LINT, '-', '--json'], { input: 'Great question!' }).stdout); assert.strictEqual(j.total, 1);
  assert.strictEqual(node([LINT, '-', '--warn-only'], { input: 'Great question!' }).status, 0);
});
test('lint style metrics: emoji pile and bold-bullet pile', () => {
  const words = 'word '.repeat(60);
  const r1 = node([LINT, '-'], { input: words + '\u{1F680}\u{1F525}\u{2728}\u{1F4AF}' });
  assert.match(r1.stdout, /emoji/);
  const bullets = ['a', 'b', 'c', 'd', 'e', 'f'].map((x) => `- **${x}** thing`).join('\n');
  assert.match(node([LINT, '-'], { input: bullets }).stdout, /bold lead-in/);
});
test('our own README and QUICKSTART files read like a person wrote them', () => {
  const r = node([LINT, path.join(ROOT, 'README.md'), path.join(ROOT, 'QUICKSTART.md')]);
  assert.strictEqual(r.status, 0, r.stdout);
});

// ------------------------------------------------ GitHub readiness
test('GitHub files exist and CI covers 3 operating systems and 3 Node versions', () => {
  for (const f of ['LICENSE', 'CONTRIBUTING.md', 'SECURITY.md', '.gitignore', '.gitattributes', '.github/pull_request_template.md',
    '.github/ISSUE_TEMPLATE/bug_report.md', '.github/ISSUE_TEMPLATE/feature_request.md', '.github/workflows/ci.yml', 'QUICKSTART.hi.md']) {
    assert.ok(fs.existsSync(path.join(ROOT, f)), f);
  }
  const ci = read('.github', 'workflows', 'ci.yml');
  for (const x of ['ubuntu-latest', 'windows-latest', 'macos-latest', '[18, 20, 22]', 'npm test', 'build-plugin.js', 'humanize-lint.js']) assert.ok(ci.includes(x), x);
  assert.match(read('LICENSE'), /^MIT License/);
  assert.match(read('.gitattributes'), /\*\.bat text eol=crlf/);
});
test('Hinglish quickstart covers the main commands', () => {
  const t = read('QUICKSTART.hi.md');
  for (const c of ['/he ', '/he-fix', '/he-doctor', '/he-humanize', 'Hinglish']) assert.ok(t.includes(c), c);
});

// ------------------------------------------------ installer v3
test('install adds agents, skill scripts and removes them on uninstall', () => {
  const d = tmp();
  install({ project: d, quiet: true });
  for (const f of ['he-reviewer.md', 'he-debugger.md', 'he-security.md']) assert.match(fs.readFileSync(path.join(d, '.claude', 'agents', f), 'utf8'), /human-engineer:cmd/);
  const lint = path.join(d, '.claude', 'skills', 'human-engineer', 'scripts', 'humanize-lint.js');
  assert.ok(fs.existsSync(lint));
  assert.strictEqual(node([lint, '-'], { input: 'Plain words only.' }).status, 0);
  install({ project: d, uninstall: true, quiet: true });
  assert.ok(!fs.existsSync(path.join(d, '.claude', 'agents')));
  assert.ok(!fs.existsSync(path.join(d, '.claude', 'skills', 'human-engineer')));
});
test('user agents are never removed on uninstall', () => {
  const d = tmp(); fs.mkdirSync(path.join(d, '.claude', 'agents'), { recursive: true });
  fs.writeFileSync(path.join(d, '.claude', 'agents', 'mine.md'), 'my agent');
  install({ project: d, quiet: true }); install({ project: d, uninstall: true, quiet: true });
  assert.ok(fs.existsSync(path.join(d, '.claude', 'agents', 'mine.md')));
});
test('--minimal installs skill and hooks only, and doctor still passes', () => {
  const d = tmp();
  const r = node([path.join(ROOT, 'install.js'), '--minimal', '--yes'], { cwd: d, env: envFor(d) });
  assert.strictEqual(r.status, 0, r.stderr);
  assert.ok(!fs.existsSync(path.join(d, '.claude', 'commands')));
  assert.ok(!fs.existsSync(path.join(d, '.claude', 'agents')));
  assert.ok(fs.existsSync(path.join(d, '.claude', 'skills', 'human-engineer', 'SKILL.md')));
  assert.strictEqual(JSON.parse(fs.readFileSync(path.join(d, '.claude', 'human-engineer.json'), 'utf8')).install, 'minimal');
  assert.match(r.stdout, /All good/, r.stdout);
  install({ project: d, quiet: true });   // upgrading from minimal to full clears the flag
  assert.strictEqual(JSON.parse(fs.readFileSync(path.join(d, '.claude', 'human-engineer.json'), 'utf8')).install, undefined);
});
test('--language hinglish is saved and reaches the session reminder', () => {
  const d = tmp();
  const r = node([path.join(ROOT, 'install.js'), '--yes', '--language', 'hinglish'], { cwd: d, env: envFor(d) });
  assert.strictEqual(r.status, 0, r.stderr);
  assert.strictEqual(JSON.parse(fs.readFileSync(path.join(d, '.claude', 'human-engineer.json'), 'utf8')).language, 'hinglish');
  const hook = path.join(d, '.claude', 'hooks', 'human-engineer', 'he-hook.js');
  const s = node([hook, 'session'], { input: JSON.stringify({ cwd: d }), env: envFor(d) });
  assert.match(s.stdout, /Reply in Hinglish/);
});
test('invalid --language is rejected', () => {
  assert.throws(() => install({ project: tmp(), language: 'x; rm -rf /', quiet: true }), /Invalid --language/);
});
test('CLAUDE.md block carries the voice and rollback lines', () => {
  const { CLAUDE_BLOCK } = require('../install.js');
  assert.match(CLAUDE_BLOCK, /Never claim to be human/); assert.match(CLAUDE_BLOCK, /rollback/i); assert.match(CLAUDE_BLOCK, /new dependencies/);
});
