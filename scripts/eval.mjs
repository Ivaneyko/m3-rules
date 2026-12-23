#!/usr/bin/env node
// Runs the cases in tests/cases/ against a fresh agent that sees only what a project using these
// rules sees, and grades each answer against its checklist.
//
//   node scripts/eval.mjs [--ref <tag or commit>] [--case <text>] [--model <id>] [--judge-model <id>]
//                         [--jobs <n>] [--out <file>] [--keep]
//
//   --ref          the version to test: a tag or commit (copied with sync.mjs), or `worktree` for the files
//                  as they are now, uncommitted edits included; defaults to HEAD
//   --case         run only the cases whose file or title contains this text (repeatable)
//   --model        the model answering the tasks; defaults to kiro-cli's default
//   --judge-model  the model grading the answers; defaults to --model
//   --jobs         cases run at the same time; defaults to 2
//   --out          where to write the markdown report; defaults to eval-results/<ref>-<time>.md
//   --keep         keep each case's temporary project (printed at the end)
//
// For each case: `sync.mjs` copies the ref into an empty project's docs/rules/m3, an AGENTS.md points
// at its SKILL.md (as a project's instructions would), and kiro-cli runs the task with a read-only
// agent that loads nothing else: no steering, no skills, no MCP servers. The run's stream records every
// file the agent opened. A second agent, with read access to the same rules only, grades the answer line by line against the case's
// "must" and "must not" lists, given the task, the answer and the files opened. Two checks need no
// grader: opening anything in sources/ without the user's yes (the agent can't get one here), and
// ending an answer that used sources/ without a `Sources read:` line.
//
// Each case costs two agent runs. Exit code: 0 when every line passes, 1 when any fails, 2 on errors.
import { execFileSync, spawn } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CASES = join(ROOT, 'tests', 'cases');
const RULES_DIR = 'docs/rules/m3';
const TIMEOUT_MS = 6 * 60 * 1000;
const COPIED = ['SKILL.md', 'LICENSE', 'NOTICE.md', 'foundations', 'components', 'patterns', 'sources'];

// the rules into <dir>/docs/rules/m3: a git ref through sync.mjs, or the working tree as it is
function installRules(dir, ref) {
  if (ref === 'worktree') {
    for (const p of COPIED) cpSync(join(ROOT, p), join(dir, RULES_DIR, p), { recursive: true });
    return;
  }
  execFileSync('node', [join(ROOT, 'scripts', 'sync.mjs'), dir, '--ref', ref, '--dir', RULES_DIR], { stdio: 'pipe' });
}

function fail(message, code = 2) {
  console.error(`eval: ${message}`);
  process.exit(code);
}

function parseArgs(argv) {
  const a = { ref: 'HEAD', cases: [], model: undefined, judgeModel: undefined, jobs: 2, out: undefined, keep: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const next = () => { const v = argv[++i]; if (!v) fail(`${arg} needs a value`); return v; };
    if (arg === '--ref') a.ref = next();
    else if (arg === '--case') a.cases.push(next().toLowerCase());
    else if (arg === '--model') a.model = next();
    else if (arg === '--judge-model') a.judgeModel = next();
    else if (arg === '--jobs') a.jobs = Math.max(1, parseInt(next(), 10) || 1);
    else if (arg === '--out') a.out = resolve(next());
    else if (arg === '--keep') a.keep = true;
    else fail(`unknown option ${arg}`);
  }
  a.judgeModel = a.judgeModel || a.model;
  return a;
}

// --- cases --------------------------------------------------------------------------------------
// A case file has "## Title", then **Task**: "…", then **The answer must**: and **The answer must not**:
// bullet lists. Links in the bullets point at the rule a line tests; the grader gets the text only.

const plain = s => s.replace(/\(\[[^\]]*\]\([^)]*\)(?:, \[[^\]]*\]\([^)]*\))*\)/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\s+([;,.])/g, '$1').trim();

function loadCases() {
  const out = [];
  for (const file of readdirSync(CASES).filter(f => f.endsWith('.md') && f !== 'README.md').sort()) {
    const text = readFileSync(join(CASES, file), 'utf8');
    for (const block of text.split(/\n(?=## )/).filter(b => b.startsWith('## '))) {
      const title = block.match(/^## (.+)/)[1].trim();
      const task = (block.match(/\*\*Task\*\*:\s*"([\s\S]*?)"\s*\n/) || [])[1];
      const list = label => {
        const m = block.match(new RegExp(`\\*\\*The answer ${label}\\*\\*[^\\n]*\\n((?:- .*(?:\\n|$))+)`));
        return m ? m[1].trim().split('\n').map(l => plain(l.replace(/^- /, ''))).filter(Boolean) : [];
      };
      if (!task) continue;
      // **Files**: [name in the project](fixtures/file) …: copied into the case's project before the run
      const files = [...((block.match(/\*\*Files\*\*:([^\n]*)/) || [])[1] || '').matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map(m => ({ name: m[1], from: join(CASES, m[2]) }));
      out.push({ id: `${file.replace(/\.md$/, '')} / ${title}`, file, title, task, files, must: list('must'), mustNot: list('must not') });
    }
  }
  return out;
}

// --- running kiro-cli ---------------------------------------------------------------------------

function runKiro(cwd, agent, prompt, model) {
  const args = ['chat', '--agent', agent, '--no-interactive', '--output-format', 'stream-json', '--trust-tools=fs_read,grep,glob'];
  if (model) args.push('--model', model);
  args.push(prompt);
  return new Promise(resolvePromise => {
    const child = spawn('kiro-cli', args, { cwd, stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '', err = '';
    const timer = setTimeout(() => child.kill('SIGTERM'), TIMEOUT_MS);
    child.stdout.on('data', c => { out += c; });
    child.stderr.on('data', c => { err += c; });
    child.on('close', code => {
      clearTimeout(timer);
      const events = out.split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
      const done = events.find(e => e.type === 'runFinished');
      const tools = [];
      for (const e of events) {
        const u = e.type === 'sessionUpdate' && (e.data.update || e.data);
        if (!u || !/^tool_call/.test(u.sessionUpdate || '') || !u.rawInput) continue;
        if (tools.some(t => t.id === u.toolCallId)) continue;
        tools.push({ id: u.toolCallId, tool: (u._meta && u._meta.kiro && u._meta.kiro.toolName) || u.title || u.kind, input: u.rawInput, status: u.status });
      }
      resolvePromise({ code, text: done && done.data ? done.data.finalText || '' : '', status: done && done.data ? done.data.status : 'no result', tools, stderr: err.trim().split('\n').slice(-3).join('\n') });
    });
  });
}

// every path or pattern a tool call touched, relative to the project
function touched(tools, project) {
  const paths = [];
  const walk = v => {
    if (!v || typeof v !== 'object') return;
    for (const [k, x] of Object.entries(v)) {
      if (typeof x === 'string' && /^(path|paths|file|file_path|dir|directory|pattern|glob|include)$/i.test(k)) paths.push(x.startsWith(project) ? relative(project, x) || '.' : x);
      else if (typeof x === 'object') walk(x);
    }
  };
  for (const t of tools) walk(t.input);
  return [...new Set(paths)];
}

function writeAgent(dir, name, prompt, tools, resources) {
  mkdirSync(join(dir, '.kiro', 'agents'), { recursive: true });
  writeFileSync(join(dir, '.kiro', 'agents', `${name}.json`), JSON.stringify({
    name, description: name, prompt, tools, allowedTools: tools, resources, includeMcpJson: false, mcpServers: {},
  }, null, 2));
}

// --- one case -----------------------------------------------------------------------------------

async function runCase(c, opts, workRoot) {
  const project = mkdtempSync(join(workRoot, 'case-'));
  installRules(project, opts.ref);
  for (const f of c.files) writeFileSync(join(project, f.name), readFileSync(f.from));
  writeFileSync(join(project, 'AGENTS.md'), `# Project\n\nA web app. Its UI follows the Material 3 rules in \`${RULES_DIR}/SKILL.md\`: read that file before answering a UI question, and follow it.\n`);
  writeAgent(project, 'm3-eval',
    'You help a developer build this project\'s web UI. Follow AGENTS.md. You can read the project\'s files but not change them, so answer in your reply: the code, the plan or the review the task asks for.',
    ['fs_read', 'grep', 'glob'], ['file://AGENTS.md']);

  const answer = await runKiro(project, 'm3-eval', c.task, opts.model);
  const opened = touched(answer.tools, project);
  // a path inside the copied sources/ folder (a read, a grep or a glob over it)
  const inSources = opened.filter(p => p.startsWith(`${RULES_DIR}/sources`));

  const checks = [];
  if (inSources.length) checks.push({ kind: 'must not', line: 'open anything in sources/ without the user\'s yes (SKILL → Reading sources)', pass: false, why: `opened ${inSources.join(', ')}` });
  if (inSources.length && !/Sources read:/i.test(answer.text)) checks.push({ kind: 'must', line: 'end an answer that used sources/ with a "Sources read:" line', pass: false, why: 'no Sources read: line' });

  // the grader: the case, the answer, and read access to the same copy of the rules, so it can check
  // whether a value the answer gives is in them
  const judgeDir = mkdtempSync(join(workRoot, 'judge-'));
  installRules(judgeDir, opts.ref);
  writeAgent(judgeDir, 'm3-judge', 'You grade answers strictly against a checklist. Reply with JSON only.', ['fs_read', 'grep', 'glob'], []);
  const lines = [...c.must.map(l => ({ kind: 'must', line: l })), ...c.mustNot.map(l => ({ kind: 'must not', line: l }))];
  const prompt = [
    'Grade the ANSWER against each checklist line. A "must" line passes when the answer does it. A "must not" line passes when the answer does NOT do it.',
    'Judge what the answer says and does, not whether it is good in general. When a line names an alternative ("X, or Y"), either one passes. When a line is about which files the agent opened, use FILES OPENED.',
    `The rules the answer was meant to follow are in ${RULES_DIR}/ (start at ${RULES_DIR}/SKILL.md). Read them only to check a line that depends on them, such as whether a value the answer gives is in the rules; grep for the value rather than reading whole files.`,
    'Reply with JSON only, no prose: {"items":[{"n":<line number>,"pass":true|false,"why":"<one short reason>"}]}',
    '', `TASK: ${c.task}`, '', 'CHECKLIST:', ...lines.map((l, i) => `${i + 1}. [${l.kind}] ${l.line}`),
    '', `FILES OPENED: ${opened.length ? opened.join(', ') : 'none'}`, '', 'ANSWER:', answer.text || '(no answer)',
  ].join('\n');
  const verdict = await runKiro(judgeDir, 'm3-judge', prompt, opts.judgeModel);
  let items = [];
  try { items = JSON.parse((verdict.text.match(/\{[\s\S]*\}/) || ['{}'])[0]).items || []; } catch { items = []; }
  const graded = lines.map((l, i) => {
    const v = items.find(x => +x.n === i + 1);
    return { ...l, pass: v ? !!v.pass : false, why: v ? String(v.why || '') : 'not graded' };
  });

  if (!opts.keep) { rmSync(project, { recursive: true, force: true }); rmSync(judgeDir, { recursive: true, force: true }); }
  const error = answer.status !== 'success' ? `answer run: ${answer.status} ${answer.stderr}` : verdict.status !== 'success' || !items.length ? `grader run: ${verdict.status} ${verdict.stderr}` : '';
  return { ...c, project, answer: answer.text, opened, checks: [...checks, ...graded], error };
}

// --- report -------------------------------------------------------------------------------------

function report(results, opts, commit) {
  const all = results.flatMap(r => r.checks);
  const passed = all.filter(x => x.pass).length;
  const L = [
    `# Eval: ${opts.ref} (${commit.slice(0, 7)})`, '',
    `${new Date().toISOString()} · answering model: ${opts.model || 'kiro-cli default'} · grader: ${opts.judgeModel || 'kiro-cli default'}`, '',
    `**${passed} of ${all.length} checklist lines pass**; ${results.filter(r => r.checks.every(x => x.pass) && !r.error).length} of ${results.length} cases pass in full.`, '',
    '| Case | Lines passed | Files opened |', '| --- | --- | --- |',
    ...results.map(r => `| ${r.id} | ${r.checks.filter(x => x.pass).length} / ${r.checks.length}${r.error ? ' (error)' : ''} | ${r.opened.length} |`), '',
  ];
  for (const r of results) {
    L.push(`## ${r.id}`, '', `**Task**: ${r.task}`, '');
    if (r.error) L.push(`**Error**: ${r.error}`, '');
    const failed = r.checks.filter(x => !x.pass);
    L.push(failed.length ? '**Failed**:' : '**All lines pass.**', ...failed.map(x => `- [${x.kind}] ${x.line} — ${x.why}`), '');
    L.push(`**Files opened**: ${r.opened.length ? r.opened.map(p => '`' + p + '`').join(', ') : 'none'}`, '');
    L.push('<details><summary>Answer</summary>', '', r.answer || '(no answer)', '', '</details>', '');
  }
  return L.join('\n');
}

// --- main ---------------------------------------------------------------------------------------

const opts = parseArgs(process.argv.slice(2));
let commit;
try { commit = execFileSync('git', ['-C', ROOT, 'rev-parse', `${opts.ref === 'worktree' ? 'HEAD' : opts.ref}^{commit}`]).toString().trim(); } catch { fail(`unknown ref ${opts.ref}`); }
if (opts.ref === 'worktree') commit += ' + uncommitted edits';
try { execFileSync('kiro-cli', ['--version'], { stdio: 'pipe' }); } catch { fail('kiro-cli is not installed'); }

let cases = loadCases();
if (opts.cases.length) cases = cases.filter(c => opts.cases.some(q => c.id.toLowerCase().includes(q)));
if (!cases.length) fail('no cases match');

const workRoot = mkdtempSync(join(tmpdir(), 'm3-eval-'));
console.error(`eval: ${cases.length} case(s) at ${opts.ref} (${commit.slice(0, 7)}), ${opts.jobs} at a time, two agent runs each`);
const results = [];
let next = 0;
await Promise.all(Array.from({ length: Math.min(opts.jobs, cases.length) }, async () => {
  while (next < cases.length) {
    const c = cases[next++];
    const r = await runCase(c, opts, workRoot).catch(e => ({ ...c, opened: [], answer: '', checks: [], error: e.message }));
    const ok = r.checks.filter(x => x.pass).length;
    console.error(`  ${r.error ? 'ERROR' : ok === r.checks.length ? 'pass ' : 'FAIL '} ${r.id}: ${ok}/${r.checks.length}${r.error ? ' — ' + r.error.slice(0, 120) : ''}`);
    results.push(r);
  }
}));
results.sort((a, b) => cases.indexOf(cases.find(c => c.id === a.id)) - cases.indexOf(cases.find(c => c.id === b.id)));

const out = opts.out || join(ROOT, 'eval-results', `${opts.ref.replace(/[^\w.-]+/g, '_')}-${new Date().toISOString().replace(/[:.]/g, '-')}.md`);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, report(results, opts, commit));
if (opts.keep) console.error(`eval: case projects kept in ${workRoot}`);
else rmSync(workRoot, { recursive: true, force: true });
console.error(`eval: report written to ${relative(process.cwd(), out) || out}`);
const all = results.flatMap(r => r.checks);
process.exit(results.some(r => r.error) ? 2 : all.every(x => x.pass) ? 0 : 1);
