#!/usr/bin/env node
/**
 * humanize-lint: finds "AI tells" in text you plan to publish (README, PR description, commit message, docs, comments).
 * Zero dependencies.
 *
 *   node humanize-lint.js <file> [more files]    lint files
 *   cat text.md | node humanize-lint.js -        lint stdin
 *   --json            machine-readable output
 *   --warn-only       always exit 0
 *   --include-code    also lint fenced code blocks (skipped by default)
 *
 * Exit code 1 when something is found (handy in CI), 0 when clean.
 * It flags patterns, not quality: a clean result does not prove the text is good, and a hit is a prompt to look, not an order.
 */
'use strict';
const fs = require('fs');

const RULES = [
  ['opener', /\b(?:certainly|absolutely|of course|sure thing)[!,.]/i, 'Cut the ceremony; start with the answer.'],
  ['opener', /\bgreat (?:question|idea|catch)\b/i, 'Skip the praise; answer.'],
  ['opener', /\bI(?:'d| would) be (?:happy|glad|delighted) to\b/i, 'Just do or say the thing.'],
  ['closer', /\bhope this helps\b/i, 'Cut it.'],
  ['closer', /\blet me know if you (?:have|need|want)\b/i, 'Cut it, or offer one concrete next step.'],
  ['ai-voice', /\bas an ai\b/i, 'Remove from published text.'],
  ['ai-voice', /^\s*here(?:'s| is) (?:the|a|an|your|my)\b/i, 'Drop the "Here is" lead-in.'],
  ['filler', /\bit(?:'s| is) (?:important|worth) (?:to )?(?:note|noting|mention|mentioning)\b/i, 'Say the thing directly.'],
  ['filler', /\bit should be noted\b/i, 'Say the thing directly.'],
  ['filler', /\bin conclusion\b|\bat the end of the day\b/i, 'Cut it.'],
  ['filler', /\b(?:moreover|furthermore)\b/i, 'Use "and", "also", or start a new sentence.'],
  ['hype', /\b(?:delve[sd]?|delving|leverag(?:e|es|ed|ing)|robust|seamless(?:ly)?|comprehensive|cutting-edge|game-?changer|unlock(?:s|ed|ing)?|elevate[sd]?|streamlin(?:e|es|ed|ing)|state-of-the-art|best-in-class|holistic|synergy|paradigm)\b/i, 'Use a plain, specific word.'],
  ['hype', /\ba testament to\b/i, 'Cut it.'],
  ['tic', /\bnot just\b[^.\n]{0,60}\bbut\b/i, 'State the point once, plainly.'],
  ['apology', /\bI apologi[sz]e for\b|\bsorry for (?:any |the )?(?:confusion|inconvenience)\b/i, 'Own it in one line and fix it.'],
  ['hedge', /\b(?:might|could) (?:possibly|potentially)\b/i, 'Pick a level of confidence and say why.'],
  ['claim', /\bsuccessfully (?:implemented|completed|created|integrated)\b/i, 'Say what you did and how you checked it.']
];

function stripCode(text) {
  let inFence = false;
  return text.split('\n').map((l) => {
    if (/^\s*```/.test(l)) { inFence = !inFence; return ''; }
    return inFence ? '' : l.replace(/`[^`\n]*`/g, '``');
  });
}

function lint(text, opts) {
  const lines = opts.includeCode ? text.split('\n') : stripCode(text);
  const findings = [];
  lines.forEach((line, i) => {
    for (const [cat, re, hint] of RULES) {
      const m = re.exec(line);
      if (m) findings.push({ line: i + 1, category: cat, match: m[0].trim(), hint });
    }
  });
  const prose = lines.join('\n');
  const words = (prose.match(/\b[\w'-]+\b/g) || []).length;
  const per100 = (n) => (words ? (n * 100) / words : 0);
  const emoji = (prose.match(/\p{Extended_Pictographic}/gu) || []).length;
  const bang = (prose.match(/!/g) || []).length;
  const dash = (prose.match(/\u2014/g) || []).length;
  if (words >= 40) {
    if (emoji >= 3) findings.push({ line: 0, category: 'style', match: emoji + ' emoji', hint: 'Use emoji only if the project already does.' });
    if (per100(bang) > 1.5 && bang >= 3) findings.push({ line: 0, category: 'style', match: bang + ' exclamation marks', hint: 'Keep the tone calm.' });
    if (per100(dash) > 1.2 && dash >= 3) findings.push({ line: 0, category: 'style', match: dash + ' em dashes', hint: 'Use commas, periods or parentheses.' });
  }
  const bullets = lines.filter((l) => /^\s*[-*]\s+/.test(l));
  const boldLead = bullets.filter((l) => /^\s*[-*]\s+\*\*/.test(l));
  if (bullets.length >= 5 && boldLead.length / bullets.length > 0.7) {
    findings.push({ line: 0, category: 'style', match: 'bold lead-in on ' + boldLead.length + ' of ' + bullets.length + ' bullets', hint: 'Bold only what must not be missed.' });
  }
  return { findings, words };
}

function main(argv) {
  const opts = { json: argv.includes('--json'), warnOnly: argv.includes('--warn-only'), includeCode: argv.includes('--include-code') };
  const targets = argv.filter((a) => !a.startsWith('--'));
  if (!targets.length) { console.error('Usage: node humanize-lint.js <file...> | -   [--json] [--warn-only] [--include-code]'); return 2; }
  const report = [];
  for (const t of targets) {
    let text;
    try { text = t === '-' ? fs.readFileSync(0, 'utf8') : fs.readFileSync(t, 'utf8'); }
    catch (e) { console.error('Cannot read ' + t + ': ' + e.message); return 2; }
    const r = lint(text, opts);
    report.push({ file: t === '-' ? '<stdin>' : t, words: r.words, findings: r.findings });
  }
  const total = report.reduce((n, r) => n + r.findings.length, 0);
  if (opts.json) console.log(JSON.stringify({ total, files: report }, null, 2));
  else {
    for (const r of report) for (const f of r.findings) console.log(`${r.file}${f.line ? ':' + f.line : ''}: [${f.category}] "${f.match}" -> ${f.hint}`);
    console.log(total ? `\n${total} possible AI tell(s). Rewrite plainly; keep every fact.` : 'No AI tells found. (Patterns only; read it once yourself.)');
  }
  return total && !opts.warnOnly ? 1 : 0;
}

if (require.main === module) process.exitCode = main(process.argv.slice(2));
module.exports = { lint, RULES };
