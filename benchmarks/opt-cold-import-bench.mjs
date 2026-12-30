#!/usr/bin/env node
/**
 * Focused benchmark for MemoryJS cold import latency, bundle/dist sizes,
 * and runtime schema validation throughput.
 *
 * Usage:
 *   node benchmarks/opt-cold-import-bench.mjs [--runs 9] [--pack] [--skip-import] [--skip-validation]
 */
import { execFileSync, execSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { performance } from 'node:perf_hooks';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const runsIdx = args.indexOf('--runs');
const RUNS = runsIdx >= 0 ? Math.max(3, Number(args[runsIdx + 1]) || 9) : 9;
const includePack = args.includes('--pack');
const skipImport = args.includes('--skip-import');
const skipValidation = args.includes('--skip-validation');

const sorted = (xs) => [...xs].sort((a, b) => a - b);
const median = (xs) => {
  const s = sorted(xs);
  const mid = s.length >> 1;
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
};
const round = (n, d = 3) => Number(n.toFixed(d));

function walkFiles(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else out.push({ path: full, size: statSync(full).size });
  }
  return out;
}

function measureBundleSizes() {
  const distDir = join(root, 'dist');
  const files = walkFiles(distDir);
  let totalBytes = 0;
  let noMapBytes = 0;
  let jsBytes = 0;
  let jsCount = 0;
  let cjsBytes = 0;
  let cjsCount = 0;
  let mapBytes = 0;
  let dtsBytes = 0;

  for (const f of files) {
    totalBytes += f.size;
    if (f.path.endsWith('.map')) {
      mapBytes += f.size;
    } else {
      noMapBytes += f.size;
      if (f.path.endsWith('.js')) {
        jsBytes += f.size;
        jsCount++;
      } else if (f.path.endsWith('.cjs')) {
        cjsBytes += f.size;
        cjsCount++;
      } else if (f.path.endsWith('.d.ts') || f.path.endsWith('.d.cts')) {
        dtsBytes += f.size;
      }
    }
  }

  // Transitive ESM files imported by dist/index.js
  const visited = new Set();
  const walkEsm = (rel) => {
    const full = resolve(distDir, rel);
    if (visited.has(full) || !existsSync(full)) return;
    visited.add(full);
    const src = readFileSync(full, 'utf8');
    for (const m of src.matchAll(/(?:from|import)\s*["'](\.[^"']+)["']/g)) {
      const next = relative(distDir, resolve(dirname(full), m[1]));
      walkEsm(next);
    }
  };
  walkEsm('index.js');
  const indexEsmTransitiveBytes = [...visited].reduce((s, f) => s + statSync(f).size, 0);

  const sizeInfo = {
    distTotalMiB: round(totalBytes / 2 ** 20, 2),
    distNoMapMiB: round(noMapBytes / 2 ** 20, 2),
    jsAndCjsMiB: round((jsBytes + cjsBytes) / 2 ** 20, 2),
    jsMiB: round(jsBytes / 2 ** 20, 2),
    jsFiles: jsCount,
    cjsMiB: round(cjsBytes / 2 ** 20, 2),
    cjsFiles: cjsCount,
    mapMiB: round(mapBytes / 2 ** 20, 2),
    dtsMiB: round(dtsBytes / 2 ** 20, 2),
    indexCjsKiB: round(statSync(join(distDir, 'index.cjs')).size / 1024, 1),
    cliJsKiB: round(statSync(join(distDir, 'cli/index.js')).size / 1024, 1),
    indexEsmTransitiveFiles: visited.size,
    indexEsmTransitiveKiB: round(indexEsmTransitiveBytes / 1024, 1),
  };

  if (includePack) {
    const out = execSync('npm pack --dry-run --ignore-scripts --json', {
      cwd: root,
      encoding: 'utf8',
    });
    const info = JSON.parse(out)[0];
    sizeInfo.tarballMiB = round(info.size / 2 ** 20, 2);
    sizeInfo.unpackedMiB = round(info.unpackedSize / 2 ** 20, 2);
    sizeInfo.tarballEntries = info.entryCount;
  }

  return sizeInfo;
}

function measureColdImports() {
  const entries = [
    { name: 'dist/index.js', rel: 'dist/index.js', mode: 'import' },
    { name: 'dist/index.cjs (require)', rel: 'dist/index.cjs', mode: 'require' },
    { name: 'dist/index.cjs (import)', rel: 'dist/index.cjs', mode: 'import' },
    { name: 'dist/core/index.js', rel: 'dist/core/index.js', mode: 'import' },
    { name: 'dist/search/index.js', rel: 'dist/search/index.js', mode: 'import' },
    { name: 'dist/utils/index.js', rel: 'dist/utils/index.js', mode: 'import' },
    { name: 'dist/sqlite.js', rel: 'dist/sqlite.js', mode: 'import' },
  ];

  const results = {};
  for (const entry of entries) {
    const full = resolve(root, entry.rel);
    const url = pathToFileURL(full).href;
    const code =
      entry.mode === 'import'
        ? `const t=performance.now();await import(${JSON.stringify(url)});console.log(JSON.stringify({ms:performance.now()-t,rss:process.memoryUsage().rss}))`
        : `const t=performance.now();require(${JSON.stringify(full)});console.log(JSON.stringify({ms:performance.now()-t,rss:process.memoryUsage().rss}))`;
    const execArgs = entry.mode === 'import' ? ['--input-type=module', '-e', code] : ['-e', code];
    const samples = [];
    for (let i = 0; i < RUNS; i++) {
      const out = execFileSync(process.execPath, execArgs, { encoding: 'utf8' });
      samples.push(JSON.parse(out.trim().split('\n').pop()));
    }
    const msVals = samples.map((s) => s.ms);
    const rssVals = samples.map((s) => s.rss);
    results[entry.name] = {
      runs: RUNS,
      medianMs: round(median(msVals), 2),
      minMs: round(Math.min(...msVals), 2),
      maxMs: round(Math.max(...msVals), 2),
      rssMiB: round(median(rssVals) / 2 ** 20, 1),
    };
  }
  return results;
}

async function measureValidation() {
  const utilsUrl = pathToFileURL(resolve(root, 'dist/utils/index.js')).href;
  const {
    EntitySchema,
    CreateEntitySchema,
    UpdateEntitySchema,
    RelationSchema,
    BatchCreateEntitiesSchema,
    AddObservationsInputSchema,
    validateEntity,
    validateRelation,
    validateTags,
    required,
    minLength,
    maxLength,
    range,
    oneOf,
    email,
    isoDate,
  } = await import(utilsUrl);

  const entity = {
    id: 'ent-001',
    name: 'Alice Smith',
    entityType: 'person',
    observations: ['Works at Acme Corp', 'Lives in Seattle', 'Knows TypeScript and Rust'],
    tags: ['Engineer', 'Backend', 'Team-Lead'],
    importance: 8,
    createdAt: '2026-01-15T10:30:00.000Z',
    lastModified: '2026-02-20T14:45:00.000Z',
  };

  const createEntity = {
    name: 'Alice Smith',
    entityType: 'person',
    observations: ['Works at Acme Corp', 'Lives in Seattle', 'Knows TypeScript and Rust'],
    tags: ['Engineer', 'Backend', 'Team-Lead'],
    importance: 8,
    projectId: 'proj-1',
    confidence: 0.95,
    version: 1,
    isLatest: true,
    createdAt: '2026-01-15T10:30:00.000Z',
  };

  const invalidEntity = {
    name: '',
    entityType: 'person',
    observations: ['ok', ''],
    importance: 15,
    unknownExtraField: true,
  };

  const batch50 = Array.from({ length: 50 }, (_, i) => ({
    name: `entity-${i}`,
    entityType: `topic-${i % 10}`,
    observations: [`observation 0 for entity ${i}`, `observation 1 for entity ${i}`, `observation 2 for entity ${i}`],
    tags: ['TagA', 'TagB'],
    importance: i % 11,
  }));

  const addObs50 = Array.from({ length: 50 }, (_, i) => ({
    entityName: `entity-${i}`,
    contents: [`new obs A ${i}`, `new obs B ${i}`],
  }));

  const updatePatch = {
    entityType: 'senior-engineer',
    observations: ['Updated obs 1', 'Updated obs 2'],
    tags: ['Staff', 'Backend'],
    importance: 9,
    lastModified: '2026-03-01T12:00:00.000Z',
    confidence: 0.9,
  };

  const relation = {
    from: 'Alice Smith',
    to: 'Acme Corp',
    relationType: 'works_at',
    weight: 0.9,
    confidence: 0.85,
    createdAt: '2026-01-15T10:30:00.000Z',
  };

  const tagsInput = ['Engineer', 'Backend', 'Team-Lead'];

  const invalidUpdate = {
    entityType: '',
    importance: 99,
    tags: ['ok', ''],
    confidence: 'bad',
  };

  const validatorRules = [
    required('name'),
    minLength('name', 2),
    maxLength('name', 100),
    range('importance', 0, 10),
    oneOf('entityType', ['person', 'project', 'concept', 'organization', 'event', 'note']),
    email('metadata.contact.email'),
    isoDate('createdAt'),
    required('metadata.owner.team.name'),
  ];
  const validatorEntity = {
    name: 'Alice Smith',
    entityType: 'person',
    observations: ['obs'],
    importance: 8,
    createdAt: '2026-01-15T10:30:00.000Z',
    metadata: { contact: { email: ['bench', 'example.test'].join('@') }, owner: { team: { name: 'core' } } },
  };

  const cases = [
    ['EntitySchema.safeParse', 5000, () => EntitySchema.safeParse(entity)],
    ['CreateEntitySchema.safeParse', 5000, () => CreateEntitySchema.safeParse(createEntity)],
    ['CreateEntitySchema.safeParse (invalid)', 2000, () => CreateEntitySchema.safeParse(invalidEntity)],
    ['UpdateEntitySchema.safeParse', 5000, () => UpdateEntitySchema.safeParse(updatePatch)],
    ['UpdateEntitySchema.safeParse (invalid)', 2000, () => UpdateEntitySchema.safeParse(invalidUpdate)],
    ['RelationSchema.safeParse', 5000, () => RelationSchema.safeParse(relation)],
    ['BatchCreateEntitiesSchema(50)', 200, () => BatchCreateEntitiesSchema.safeParse(batch50)],
    ['AddObservationsInputSchema(50)', 500, () => AddObservationsInputSchema.safeParse(addObs50)],
    ['validateEntity', 5000, () => validateEntity(entity)],
    ['validateRelation', 5000, () => validateRelation(relation)],
    ['validateTags', 5000, () => validateTags(tagsInput)],
    ['validators: 8 rules on entity', 10000, () => {
      for (let i = 0; i < validatorRules.length; i++) validatorRules[i].validate(validatorEntity);
    }],
    ['validators: deep dot path required()', 10000, () => validatorRules[7].validate(validatorEntity)],
    ['validators: isoDate() rule', 10000, () => validatorRules[6].validate(validatorEntity)],
  ];

  const results = {};
  for (const [name, iters, fn] of cases) {
    // Warmup
    const warmup = Math.min(500, iters);
    for (let i = 0; i < warmup; i++) fn();

    const samples = [];
    for (let r = 0; r < RUNS; r++) {
      const t0 = performance.now();
      for (let i = 0; i < iters; i++) fn();
      samples.push(performance.now() - t0);
    }
    const medMs = median(samples);
    results[name] = {
      runs: RUNS,
      iters,
      medianMs: round(medMs, 3),
      usPerOp: round((medMs * 1000) / iters, 3),
      opsPerSec: Math.round(iters / (medMs / 1000)),
    };
  }
  return results;
}

const report = {
  date: new Date().toISOString(),
  node: process.version,
  runs: RUNS,
  bundle: measureBundleSizes(),
  ...(skipImport ? {} : { coldImport: measureColdImports() }),
  ...(skipValidation ? {} : { validation: await measureValidation() }),
};

console.log(JSON.stringify(report, null, 2));
