#!/usr/bin/env node
/**
 * Compatibility probe: does an older memoryjs read and keep the procedure
 * name companion that `ProcedureStore` writes?
 *
 * Usage:
 *   node scripts/procedure-name-compat.mjs <memoryjs-package-dir> [--sqlite]
 *
 * <memoryjs-package-dir> is an installed package, for example the result of
 * `npm install @danielsimonjr/memoryjs@5.1.0` in an empty folder:
 * `<folder>/node_modules/@danielsimonjr/memoryjs`. `--sqlite` runs the probe
 * on the SQLite backend (needs Node >= 22.16.0); the default is JSONL.
 *
 * The probe creates a procedure with the OLD version, adds the companion in
 * the shape that the current `ProcedureStore` writes (an entity
 * `<id>::name` of type `procedure-name` with the name as its observation and
 * the procedure as its parent, and a `has_name` relation), then checks:
 *   1. the old reader returns name = id and an unchanged description;
 *   2. an old write (`refineProcedure`) keeps the companion and the relation;
 *   3. an old delete (`deleteEntities([id])`) removes the relation and
 *      leaves the companion as an orphan (the documented residual).
 * It prints one line per check and exits 1 when a check fails.
 *
 * Keep the companion shape below equal to `nameEntityName`,
 * `PROCEDURE_NAME_ENTITY_TYPE` and `HAS_NAME_RELATION` in
 * `src/agent/procedural/ProcedureStore.ts`.
 */
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const COMPANION_TYPE = 'procedure-name';
const HAS_NAME = 'has_name';
const companionName = id => `${id}::name`;

const args = process.argv.slice(2);
const pkgDir = args.find(a => !a.startsWith('--'));
if (!pkgDir) {
  console.error('usage: node scripts/procedure-name-compat.mjs <memoryjs-package-dir> [--sqlite]');
  process.exit(2);
}
const sqlite = args.includes('--sqlite');
if (sqlite) process.env.MEMORY_STORAGE_TYPE = 'sqlite';

const entry = pathToFileURL(join(resolve(pkgDir), 'dist', 'index.js')).href;
const { ManagerContext } = await import(entry);

const dir = mkdtempSync(join(tmpdir(), 'proc-name-compat-'));
let failed = 0;
const check = (label, ok, detail) => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${label}${ok ? '' : ` -- ${detail}`}`);
  if (!ok) failed += 1;
};

try {
  const ctx = new ManagerContext(join(dir, sqlite ? 'memory.db' : 'memory.jsonl'));
  const pm = ctx.procedureManager;
  const id = 'proc-compat';
  const description = 'Send a link.';
  await pm.addProcedure({
    id,
    description,
    steps: [
      { order: 1, action: 'send', parameters: {} },
      { order: 2, action: 'confirm', parameters: {} },
    ],
  });
  await ctx.entityManager.createEntities([
    { name: companionName(id), entityType: COMPANION_TYPE, observations: ['Reset password'], parentId: id },
  ]);
  await ctx.relationManager.createRelations([{ from: id, to: companionName(id), relationType: HAS_NAME }]);

  const read = await pm.getProcedure(id);
  check('old read: name = id', read?.name === id, `name=${JSON.stringify(read?.name)}`);
  check('old read: description unchanged', read?.description === description,
    `description=${JSON.stringify(read?.description)}`);
  check('old read: steps unchanged', read?.steps?.length === 2, `steps=${read?.steps?.length}`);

  await pm.refineProcedure(id, { success: true });
  const hasRelation = async () => (await ctx.relationManager.getRelations(id))
    .some(r => r.from === id && r.relationType === HAS_NAME && r.to === companionName(id));
  const companion = await ctx.entityManager.getEntity(companionName(id));
  check('old write keeps the companion', companion?.observations?.[0] === 'Reset password',
    `companion=${JSON.stringify(companion?.observations)}`);
  check('old write keeps has_name', await hasRelation(), 'relation missing');
  const after = await pm.getProcedure(id);
  check('old write: description unchanged', after?.description === description,
    `description=${JSON.stringify(after?.description)}`);

  await ctx.entityManager.deleteEntities([id]);
  const orphan = await ctx.entityManager.getEntity(companionName(id));
  check('residual: old delete leaves the companion', orphan !== null && orphan !== undefined, 'companion gone');
  const rels = await ctx.relationManager.getRelations(companionName(id));
  check('residual: old delete removes has_name', rels.length === 0, `relations=${rels.length}`);
  if (typeof ctx.close === 'function') await ctx.close();
} finally {
  try { rmSync(dir, { recursive: true, force: true }); } catch { /* temp dir */ }
}
process.exit(failed === 0 ? 0 : 1);
