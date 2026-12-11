// usage: node exitchild.mjs <dist index URL> <jsonl|sqlite> <dir> <awaited|burst>  -- writes then process.exit(0) WITHOUT close
import path from 'node:path';
const [, , url, backend, dir, mode] = process.argv;
const m = await import(url);
process.env.MEMORY_EMBEDDING_PROVIDER = 'none';
process.env.MEMORY_TRANSITION_LEDGER = 'true';
process.env.MEMORY_GOVERNANCE_ENABLED = 'true';
process.env.MEMORY_OBSERVATIONS_COLUMNAR = 'true';
const ctx = new m.ManagerContext({ storagePath: path.join(dir, backend === 'jsonl' ? 'g.jsonl' : 'g.db'), storageType: backend });
void ctx.transitionLedger;
if (mode === 'awaited') {
  for (let i = 0; i < 30; i++) await ctx.entityManager.createEntities([{ name: `e${i}`, entityType: 't', observations: [`o${i}`] }]);
  await ctx.observationManager.addObservations([{ entityName: 'e0', contents: ['late'] }]);
} else {
  const ps = [];
  for (let i = 0; i < 30; i++) ps.push(ctx.entityManager.createEntities([{ name: `e${i}`, entityType: 't', observations: [`o${i}`] }]).catch(() => {}));
  await Promise.all(ps);
}
process.exit(0);
