// Runs the differential scenario list against ONE build. usage: node scenarios.mjs <base|branch> <out.json> <dist index URL> <work folder>
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const which = process.argv[2];
const outFile = process.argv[3];
const url = process.argv[4];
const W = process.argv[5];
const m = await import(url);
const ROOT = path.join(W, 'run-' + which).replace(/\\/g, '/');
fs.mkdirSync(ROOT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let unhandled = [];
process.on('unhandledRejection', (e) => unhandled.push('unhandledRejection:' + norm(String(e?.message ?? e)).slice(0, 50)));
process.on('uncaughtException', (e) => unhandled.push('uncaughtException:' + norm(String(e?.message ?? e)).slice(0, 50)));

function norm(s) {
  return String(s).split(ROOT).join('<R>').split(ROOT.replace(/\//g, '\\')).join('<R>').replace(/run-(base|branch)/g, 'run-X').replace(/\\/g, '/');
}
const errStr = (e) => `REJECT ${e?.name ?? typeof e}: ${norm(e?.message ?? e).slice(0, 60)}`;
function sum(v) {
  if (v === undefined) return 'void';
  if (v === null) return 'null';
  if (Array.isArray(v)) return `array(${v.length})`;
  if (typeof v === 'string') return `string(${v.length})`;
  if (typeof v === 'object') {
    if (Array.isArray(v.entities)) return `graph(e=${v.entities.length},r=${v.relations?.length})`;
    if (typeof v.name === 'string') return `obj(${v.name})`;
    return 'object';
  }
  return String(v);
}
function listFiles(dir) {
  const out = [];
  const walk = (d, rel) => {
    let ents;
    try { ents = fs.readdirSync(d, { withFileTypes: true }); } catch { return; }
    for (const e of ents) {
      const r = rel ? rel + '/' + e.name : e.name;
      if (e.isDirectory()) { out.push(r + '/'); walk(path.join(d, e.name), r); } else out.push(r);
    }
  };
  walk(dir, '');
  return out.sort();
}
function rmTree(dir) {
  let ents;
  try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of ents) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) rmTree(p); else { try { fs.unlinkSync(p); } catch {} }
  }
  try { fs.rmdirSync(dir); } catch {}
}
function counts(dir, backend) {
  const c = { entities: '-', relations: '-', ledger: 0 };
  try {
    if (backend === 'jsonl') {
      const f = path.join(dir, 'g.jsonl');
      if (fs.existsSync(f)) {
        let e = 0, r = 0;
        for (const line of fs.readFileSync(f, 'utf8').split('\n')) {
          if (!line.trim()) continue;
          try { const o = JSON.parse(line); if (o.type === 'entity') e++; else if (o.type === 'relation') r++; } catch { e = 'CORRUPT'; }
        }
        c.entities = e; c.relations = r;
      }
    } else {
      const f = path.join(dir, 'g.db');
      if (fs.existsSync(f)) {
        const db = new DatabaseSync(f, { readOnly: true });
        c.entities = db.prepare('SELECT count(*) n FROM entities').get().n;
        c.relations = db.prepare('SELECT count(*) n FROM relations').get().n;
        db.close();
      }
    }
    const lf = path.join(dir, 'g.ledger.jsonl');
    if (fs.existsSync(lf)) c.ledger = fs.readFileSync(lf, 'utf8').split('\n').filter((l) => l.trim()).length;
  } catch (e) { c.entities = 'ERR:' + norm(e.message).slice(0, 40); }
  return c;
}

const FLAGS = ['MEMORY_TRANSITION_LEDGER', 'MEMORY_GOVERNANCE_ENABLED', 'MEMORY_OBSERVATIONS_COLUMNAR', 'MEMORY_AUTO_DECAY', 'MEMORY_DECAY_INTERVAL_MS', 'MEMORY_CONSOLIDATION_SCHEDULER_ENABLED', 'MEMORY_CONSOLIDATION_INTERVAL_MS'];
process.env.MEMORY_EMBEDDING_PROVIDER = 'none';
function setFlags(on) {
  for (const f of FLAGS) delete process.env[f];
  if (on === 'sidecars') {
    process.env.MEMORY_TRANSITION_LEDGER = 'true';
    process.env.MEMORY_GOVERNANCE_ENABLED = 'true';
    process.env.MEMORY_OBSERVATIONS_COLUMNAR = 'true';
  } else if (on === 'ledger') {
    process.env.MEMORY_TRANSITION_LEDGER = 'true';
  } else if (on === 'timers') {
    process.env.MEMORY_AUTO_DECAY = 'true';
    process.env.MEMORY_DECAY_INTERVAL_MS = '20';
    process.env.MEMORY_CONSOLIDATION_SCHEDULER_ENABLED = 'true';
    process.env.MEMORY_CONSOLIDATION_INTERVAL_MS = '20';
  }
}

const results = [];
let n = 0;
async function run(name, backend, flags, body, opts = {}) {
  setFlags(flags);
  unhandled = [];
  const dir = path.join(ROOT, String(++n).padStart(3, '0'));
  fs.mkdirSync(dir, { recursive: true });
  const ctx = new m.ManagerContext({ storagePath: path.join(dir, backend === 'jsonl' ? 'g.jsonl' : 'g.db'), storageType: backend });
  if (flags === "sidecars" || flags === "ledger") void ctx.transitionLedger;
  const steps = [];
  const step = async (label, fn) => {
    try { const v = await fn(); steps.push(`${label}=ok:${sum(v)}`); return v; }
    catch (e) { steps.push(`${label}=${errStr(e)}`); }
  };
  const extra = {};
  try { await body({ ctx, dir, step, extra, backend }); } catch (e) { steps.push('BODY-' + errStr(e)); }
  await sleep(opts.settle ?? 400);
  const files = listFiles(dir).map((f) => f.replace(/backup_[0-9_-]+/g, "backup_T").replace(/\.tmp\.\d+\.[0-9a-f]+/g, ".tmp.X"));
  const c = opts.skipCounts ? { entities: '-', relations: '-', ledger: 0 } : counts(dir, backend);
  try { ctx.close(); } catch {}
  await sleep(50);
  results.push({
    scenario: name, backend, flags,
    outcome: steps.join('; ') + (unhandled.length ? '; UNHANDLED=' + [...new Set(unhandled)].join('|') : ''),
    files: files.join(','),
    counts: `e=${c.entities},r=${c.relations},ledger=${c.ledger}`,
    extra: JSON.stringify(extra),
  });
  rmTree(dir);
}

const seed = async (ctx) => {
  await ctx.entityManager.createEntities([
    { name: 'a', entityType: 't', observations: ['x'] },
    { name: 'b', entityType: 't', observations: ['y'] },
    { name: 'c', entityType: 't', observations: ['z'] },
  ]);
  await ctx.relationManager.createRelations([{ from: 'a', to: 'b', relationType: 'r' }]);
};

for (const backend of ['jsonl', 'sqlite']) {
  // ---- normal lifecycle ----
  for (const flags of ['off', 'sidecars']) {
    await run(`lifecycle sidecars=${flags}`, backend, flags, async ({ ctx, step }) => {
      await step('create50', () => ctx.entityManager.createEntities(Array.from({ length: 50 }, (_, i) => ({ name: `e${i}`, entityType: 't', observations: [`o${i}`] }))));
      await step('rel', () => ctx.relationManager.createRelations(Array.from({ length: 49 }, (_, i) => ({ from: `e${i}`, to: `e${i + 1}`, relationType: 'r' }))));
      await step('obs', () => ctx.observationManager.addObservations([{ entityName: 'e0', contents: ['extra'] }, { entityName: 'e1', contents: ['extra2'] }]));
      await step('search', async () => (await ctx.searchManager.searchNodes('e1')).entities);
      await step('close', () => ctx.close());
    });
  }
  // ---- after close(), per call ----
  const post = {
    'entity create': (ctx) => ctx.entityManager.createEntities([{ name: 'n1', entityType: 't', observations: ['p'] }]),
    'relation create': (ctx) => ctx.relationManager.createRelations([{ from: 'b', to: 'c', relationType: 'r' }]),
    'observation add': (ctx) => ctx.observationManager.addObservations([{ entityName: 'a', contents: ['late'] }]),
    'batch': (ctx) => ctx.batch((b) => { b.createEntity({ name: 'bt', entityType: 't', observations: [] }); }),
    'loadGraph': (ctx) => ctx.storage.loadGraph(),
    'getEntity': (ctx) => ctx.entityManager.getEntity('a'),
    'searchNodes': async (ctx) => (await ctx.searchManager.searchNodes('x')).entities,
    'getEntityByName': async (ctx) => { await ctx.storage.loadGraph(); return ctx.storage.getEntityByName('a'); },
    'backup': (ctx) => ctx.ioManager.createBackup(),
    'saved search': (ctx) => ctx.searchManager.saveSearch({ name: 's1', query: 'a' }),
    'export': async (ctx) => ctx.ioManager.exportGraph(await ctx.storage.loadGraph(), 'json'),
    'tag alias': (ctx) => ctx.tagManager.addTagAlias('al', 'canon'),
    'ref index write': (ctx) => ctx.refIndex.register('r1', 'a'),
  };
  for (const [label, fn] of Object.entries(post)) {
    await run(`after close: ${label}`, backend, 'off', async ({ ctx, step }) => {
      await seed(ctx);
      ctx.close();
      await step(label, () => fn(ctx));
    });
  }
  // ledger append, built before close / first accessed after close
  await run('after close: ledger append (ledger built before close)', backend, 'ledger', async ({ ctx, step }) => {
    await seed(ctx);
    const led = ctx.transitionLedger;
    ctx.close();
    await step('ledger.append', () => led.append({ entityId: 'a', field: 'f', from: 1, to: 2 }));
  });
  await run('after close: ledger append (ledger first accessed after close)', backend, 'ledger', async ({ ctx, step }) => {
    await seed(ctx);
    ctx.close();
    await step('ledger.append', () => ctx.transitionLedger.append({ entityId: 'a', field: 'f', from: 1, to: 2 }));
  });
  await run('after close: entity create via emitter with ledger+audit+column on', backend, 'sidecars', async ({ ctx, step }) => {
    await seed(ctx);
    ctx.close();
    await step('createEntities', () => ctx.entityManager.createEntities([{ name: 'n1', entityType: 't', observations: ['p'] }]));
  });
  // ---- close twice ----
  await run('close() twice', backend, 'sidecars', async ({ ctx, step }) => {
    await seed(ctx);
    await step('close1', () => ctx.close());
    await step('close2', () => ctx.close());
  });
  // ---- close during burst of 100 un-awaited creates ----
  for (const flags of ['off', 'sidecars']) {
    await run(`close() during 100 un-awaited creates sidecars=${flags}`, backend, flags, async ({ ctx, extra }) => {
      await seed(ctx);
      const ps = Array.from({ length: 100 }, (_, i) =>
        ctx.entityManager.createEntities([{ name: `burst${i}`, entityType: 't', observations: [`o${i}`] }]).then(() => 'ok', (e) => errStr(e)));
      ctx.close();
      const rs = await Promise.all(ps);
      const ok = rs.filter((x) => x === 'ok').length;
      extra.resolved = ok; extra.rejected = rs.length - ok;
      extra.errors = [...new Set(rs.filter((x) => x !== 'ok'))].slice(0, 3);
    }, { settle: 1500 });
  }
  // ---- close then remove folder then 500ms ----
  for (const flags of ['off', 'sidecars']) {
    await run(`close(), rm folder, wait 500ms sidecars=${flags}`, backend, flags, async ({ ctx, dir, extra }) => {
      await seed(ctx);
      await ctx.observationManager.addObservations([{ entityName: 'a', contents: ['more'] }]);
      ctx.close();
      rmTree(dir);
      extra.existsImmediately = fs.existsSync(dir);
      await sleep(500);
      extra.existsAfter500 = fs.existsSync(dir);
      if (fs.existsSync(dir)) extra.reappeared = listFiles(dir);
    }, { skipCounts: true, settle: 50 });
  }
  // ---- schedulers then close ----
  await run('schedulers started, close(), wait 300ms', backend, 'timers', async ({ ctx, extra }) => {
    await seed(ctx);
    const ticks = { decay: 0, cons: 0, dream: 0 };
    const d = ctx.decayScheduler; const cs = ctx.consolidationScheduler; const de = ctx.dreamEngine({ intervalMs: 20 });
    extra.have = { d: !!d, cs: !!cs };
    for (const [obj, key, meth] of [[d, 'decay', 'runDecayCycle'], [cs, 'cons', 'runConsolidationCycle'], [de, 'dream', 'runDreamCycle']]) {
      if (!obj) continue;
      const orig = obj[meth].bind(obj);
      obj[meth] = (...a) => { ticks[key]++; return orig(...a); };
    }
    d?.start(); cs?.start(); de.start();
    await sleep(120);
    extra.ticksBeforeClose = { ...ticks };
    ctx.close();
    await sleep(30);
    const atClose = { ...ticks };
    await sleep(300);
    extra.tickedAfterClose = { decay: ticks.decay > atClose.decay, cons: ticks.cons > atClose.cons, dream: ticks.dream > atClose.dream };
    extra.runningAfterClose = { d: d?.isRunning?.(), cs: cs?.isRunning?.(), de: de.isRunning() };
    d?.stop(); cs?.stop(); de.stop();
  }, { settle: 50 });
}

fs.writeFileSync(outFile, JSON.stringify(results, null, 1));
try { fs.rmdirSync(ROOT); } catch {}
console.log(which, 'rows', results.length);
