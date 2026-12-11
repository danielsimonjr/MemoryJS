// Close-behaviour differential: runs one scenario list against the published 6.0.0 package and against the
// build in dist/, then prints one row per scenario and backend (SAME or DIFF).
//
// usage: node tools/close-differential/run.mjs [baselineVersion]
// Needs `bun run build` first. Installs the baseline into a temp folder with npm; without the network it
// prints a SKIP line and exits 0. At most 10 child processes, each with a timeout.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL, fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '..', '..');
const version = process.argv[2] ?? '6.0.0';
const branchIndex = path.join(repo, 'dist', 'index.js');
if (!fs.existsSync(branchIndex)) {
  console.error('dist/index.js is missing: run `bun run build` first.');
  process.exit(1);
}
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'memoryjs-close-diff-'));
const run = (args, opts = {}) =>
  spawnSync(process.execPath, args, { encoding: 'utf8', timeout: 280_000, stdio: ['ignore', 'pipe', 'pipe'], ...opts });

function removeTree(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) removeTree(p);
    else fs.unlinkSync(p);
  }
  fs.rmdirSync(dir);
}

const baseDir = path.join(work, 'base');
fs.mkdirSync(baseDir);
fs.writeFileSync(path.join(baseDir, 'package.json'), '{"name":"close-diff-base","private":true}');
if (!/^[0-9]+\.[0-9]+\.[0-9]+$/.test(version)) throw new Error(`not a version: ${version}`);
const npm = spawnSync(`npm install --prefer-online --no-audit --no-fund @danielsimonjr/memoryjs@${version}`, {
  cwd: baseDir, encoding: 'utf8', timeout: 280_000, shell: true, stdio: ['ignore', 'pipe', 'pipe'],
});
const baseIndex = path.join(baseDir, 'node_modules', '@danielsimonjr', 'memoryjs', 'dist', 'index.js');
if (npm.status !== 0 || !fs.existsSync(baseIndex)) {
  console.log(`SKIP: could not install @danielsimonjr/memoryjs@${version} (no network?): ${(npm.stderr || '').slice(0, 200)}`);
  removeTree(work);
  process.exit(0);
}
const urls = { base: pathToFileURL(baseIndex).href, branch: pathToFileURL(branchIndex).href };

const rows = {};
for (const which of ['base', 'branch']) {
  const out = path.join(work, `out-${which}.json`);
  const r = run([path.join(here, 'scenarios.mjs'), which, out, urls[which], work]);
  if (r.status !== 0) throw new Error(`scenarios ${which} exit ${r.status}: ${r.stderr.slice(0, 300)}`);
  rows[which] = JSON.parse(fs.readFileSync(out, 'utf8'));
}

function snap(dir, backend) {
  const lines = (f) => (fs.existsSync(path.join(dir, f)) ? fs.readFileSync(path.join(dir, f), 'utf8').split('\n').filter((l) => l.trim()) : []);
  const valid = (ls) => ls.filter((l) => { try { JSON.parse(l); return true; } catch { return false; } }).length;
  // A temp file name holds a pid and random hex: keep only its shape.
  const out = { files: fs.readdirSync(dir).sort().filter((f) => !/-(shm|wal)$/.test(f)).map((f) => f.replace(/\.tmp\.[0-9]+\.[0-9a-f]+$/, '.tmp.*')).join(',') };
  out.graph = backend === 'jsonl' ? `lines=${lines('g.jsonl').length},valid=${valid(lines('g.jsonl'))}` : 'sqlite';
  for (const f of ['g.ledger.jsonl']) out[f] = `lines=${lines(f).length},valid=${valid(lines(f))}`;
  return out;
}
for (const which of ['base', 'branch']) {
  for (const backend of ['jsonl', 'sqlite']) {
    for (const mode of ['awaited', 'burst']) {
      const dir = path.join(work, `exit-${which}-${backend}-${mode}`);
      fs.mkdirSync(dir, { recursive: true });
      const r = run([path.join(here, 'exitchild.mjs'), urls[which], backend, dir, mode]);
      const s = snap(dir, backend);
      // Not compared: the column-store mirror and the governance audit log append asynchronously on both builds,
      // so a process exit cuts them at a line that varies from run to run on the baseline too.
      rows[which].push({ scenario: `process.exit without close, writes ${mode}`, backend, outcome: `exit=${r.status}`, files: s.files, counts: `graph:${s.graph} ledger:${s['g.ledger.jsonl']}`, extra: '{}' });
    }
  }
}

const a = rows.base, b = rows.branch;
let same = 0, diff = 0;
for (let i = 0; i < a.length; i++) {
  const x = a[i], y = b[i];
  if (x.scenario !== y.scenario || x.backend !== y.backend) throw new Error('row mismatch ' + i);
  const ok = ['outcome', 'files', 'counts', 'extra'].every((k) => x[k] === y[k]);
  if (ok) same++; else diff++;
  console.log(`${ok ? 'SAME' : 'DIFF'}\t${x.backend}\t${x.scenario}`);
  if (!ok) for (const k of ['outcome', 'files', 'counts', 'extra']) if (x[k] !== y[k]) console.log(`      ${k} ${version}: ${x[k]}\n      ${k} branch: ${y[k]}`);
}
console.log(`rows=${a.length} SAME=${same} DIFF=${diff}`);
removeTree(work);
