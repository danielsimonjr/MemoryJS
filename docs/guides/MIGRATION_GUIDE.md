# MemoryJS Migration Guide

> **Code samples.** Samples assume `const ctx = new ManagerContext('./memory.jsonl')` and the placeholders `graph: KnowledgeGraph` (from `await ctx.storage.loadGraph()`), `entities: Entity[]` and `storage: IGraphStorage`. Every other name in a sample is imported or declared in it.

**Version**: 4.5.0 (Unreleased changes noted inline)
**Last Updated**: 2026-11-06

> **Recent migrations** — all backwards-compatible (additive):
>
> - **v1.6.0 → v1.7.0** — `Entity.tags` already existed; new optional fields
>   `ttl`, `confidence` added (auto-undefined for legacy entities).
> - **v1.7.0 → v1.8.0** — Added `Entity.projectId` and v1.8 versioning fields
>   (`version`, `parentEntityName`, `rootEntityName`, `isLatest`,
>   `supersededBy`). All optional; legacy entities behave as v1.7.
> - **v1.8.0 → v1.9.0** — Local-embeddings provider became the default
>   (`MEMORY_EMBEDDING_PROVIDER=local`). Set explicitly to `none` to skip
>   embedding generation if you don't want it.
> - **v1.9.0 → v1.11.0** — `Entity.contentHash` field added (SHA-256;
>   populated by `MemoryEngine` for conversation turns). SQLite gains
>   `idx_entities_content_hash` index automatically on first run.
> - **v1.11.0 → v1.12.0** — `MEMORY_BACKEND=sqlite|in-memory` env var added;
>   default `sqlite` preserves existing behavior. `IMemoryBackend` is opt-in.
> - **v1.13.0 → v1.14.0** — `MEMORY_VALIDATE_ON_STORE=true` opt-in pre-storage
>   hook; default off so legacy callers see no behavior change.
> - **v1.14.0 → v2.9.0** — New optional `Entity` fields (`validFrom`,
>   `validUntil`, `observationMeta[]`) for bitemporal queries; absent ⇒
>   unbounded validity (matches pre-v1.14 behavior). New optional
>   `AgentEntity` fields (`allowedRoles`, `visibleFrom`, `visibleUntil`)
>   for visibility expansion; absent ⇒ no extra gating.
> - **v1.14.0 → v2.9.0 (knowledge-graph-as-core convergence)** — New
>   optional `Entity.id` (stable UUID, backfilled automatically); new
>   `EntityManager.renameEntity()` / `listEntities()`; `GraphEventEmitter`
>   parity on `SQLiteStorage`; graph-connectivity signals in search/salience/decay
>   (all default-off); agent-memory blob-to-graph decomposition for
>   procedures/work-threads/session-checkpoints (auto-migrates on read).
>   See [Storage-Shape & Constructor Changes](#storage-shape--constructor-changes-v1140--v290)
>   below for details.
>
> No breaking changes have been introduced through v2.9.0. SQLite
> migrations are idempotent — running an older `dist/` against a newer
> schema is safe; running newer code against an older `.db` triggers
> automatic schema additions.

Guide for migrating between versions, storage backends, and from other knowledge graph solutions.

---

## Table of Contents

1. [Version Migration](#version-migration)
2. [Storage Backend Migration](#storage-backend-migration)
3. [Data Format Migration](#data-format-migration)
4. [Storage-Shape & Constructor Changes (v1.14.0 → v2.9.0)](#storage-shape--constructor-changes-v1140--v290)
5. [4.5 → next](#45--next)
6. [Behavioral Changes (post-v2.9.0)](#behavioral-changes-post-v290)
6. [Migrating from Other Solutions](#migrating-from-other-solutions)
7. [Breaking Changes Reference](#breaking-changes-reference)
8. [Migration Scripts](#migration-scripts)
9. [Rollback Procedures](#rollback-procedures)
10. [Testing Migrations](#testing-migrations)

---

## Version Migration

### Checking Current Version

```typescript
import pkg from '@danielsimonjr/memoryjs/package.json' with { type: 'json' };
console.log(`Current version: ${pkg.version}`);
```

### Version Compatibility

| From Version | To Version | Migration Required | Notes |
|--------------|------------|-------------------|-------|
| 1.0.x | 1.1.x | No | Fully compatible |
| 1.1.0 | 1.1.1 | No | Security patch only |

### Upgrade Process

```bash
# 1. Backup current data
npm run backup  # or manual backup

# 2. Update package
npm update @danielsimonjr/memoryjs

# 3. Run any migration scripts (if needed)
npx memoryjs-migrate

# 4. Verify installation
npm test
```

### Pre-Upgrade Checklist

- [ ] Create full backup of data files
- [ ] Note current version number
- [ ] Review changelog for breaking changes
- [ ] Run tests on current version
- [ ] Plan rollback strategy
- [ ] Schedule maintenance window (for production)

---

## Storage Backend Migration

### JSONL to SQLite Migration

Use the built-in migration tool:

```bash
# Using the migration tool
npx tsx tools/migrate-from-jsonl-to-sqlite/index.ts \
  --input ./memory.jsonl \
  --output ./memory.db \
  --verify
```

Or programmatically:

```typescript
import { ManagerContext } from '@danielsimonjr/memoryjs';
import { GraphStorage, SQLiteStorage } from '@danielsimonjr/memoryjs';

async function migrateJSONLtoSQLite(jsonlPath: string, sqlitePath: string) {
  // 1. Load from JSONL
  const jsonlStorage = new GraphStorage(jsonlPath);
  const graph = await jsonlStorage.loadGraph();

  console.log(`Loaded ${graph.entities.length} entities, ${graph.relations.length} relations`);

  // 2. Create SQLite storage
  const sqliteStorage = new SQLiteStorage(sqlitePath);

  // 3. Save to SQLite
  await sqliteStorage.saveGraph({ ...graph, entities: [...graph.entities], relations: [...graph.relations] });

  // 4. Verify migration
  const verifyGraph = await sqliteStorage.loadGraph();

  if (verifyGraph.entities.length !== graph.entities.length) {
    throw new Error('Entity count mismatch after migration');
  }

  if (verifyGraph.relations.length !== graph.relations.length) {
    throw new Error('Relation count mismatch after migration');
  }

  console.log('Migration completed and verified successfully');

  return {
    entities: graph.entities.length,
    relations: graph.relations.length
  };
}

// Usage
await migrateJSONLtoSQLite('./memory.jsonl', './memory.db');
```

### SQLite to JSONL Migration

```typescript
import { GraphStorage, SQLiteStorage } from '@danielsimonjr/memoryjs';

async function migrateSQLiteToJSONL(sqlitePath: string, jsonlPath: string) {
  // 1. Load from SQLite
  const sqliteStorage = new SQLiteStorage(sqlitePath);
  const graph = await sqliteStorage.loadGraph();

  // 2. Save to JSONL
  const jsonlStorage = new GraphStorage(jsonlPath);
  await jsonlStorage.saveGraph({ ...graph, entities: [...graph.entities], relations: [...graph.relations] });

  // 3. Verify
  const verifyGraph = await jsonlStorage.loadGraph();

  console.log(`Migrated ${verifyGraph.entities.length} entities`);

  // 4. Close SQLite connection
  sqliteStorage.close();
}
```

### Migration with Progress Tracking

```typescript
import { createStorageFromPath } from '@danielsimonjr/memoryjs';
async function migrateWithProgress(sourcePath: string, targetPath: string) {
  const sourceStorage = createStorageFromPath(sourcePath);
  const targetStorage = createStorageFromPath(targetPath);

  console.log('Loading source data...');
  const graph = await sourceStorage.loadGraph();

  console.log(`Found ${graph.entities.length} entities`);
  console.log(`Found ${graph.relations.length} relations`);

  // Batch migrate for large datasets
  const batchSize = 1000;
  const batches = Math.ceil(graph.entities.length / batchSize);

  for (let i = 0; i < batches; i++) {
    const start = i * batchSize;
    const end = Math.min(start + batchSize, graph.entities.length);
    const progress = ((i + 1) / batches * 100).toFixed(1);

    console.log(`Processing batch ${i + 1}/${batches} (${progress}%)`);

    // Process batch...
  }

  console.log('Saving to target...');
  await targetStorage.saveGraph({ ...graph, entities: [...graph.entities], relations: [...graph.relations] });

  console.log('Migration complete!');
}
```

---

## Data Format Migration

### Adding Missing Fields

If upgrading from an older format that's missing new fields:

```typescript
import { ManagerContext, Entity } from '@danielsimonjr/memoryjs';

async function addMissingFields(storagePath: string) {
  const ctx = new ManagerContext(storagePath);
  const graph = await ctx.storage.loadGraph();

  let updated = 0;

  for (const entity of graph.entities) {
    let modified = false;

    // Add createdAt if missing
    if (!entity.createdAt) {
      entity.createdAt = new Date().toISOString();
      modified = true;
    }

    // Add lastModified if missing
    if (!entity.lastModified) {
      entity.lastModified = entity.createdAt || new Date().toISOString();
      modified = true;
    }

    // Initialize tags array if missing
    if (!entity.tags) {
      entity.tags = [];
      modified = true;
    }

    // Set default importance if missing
    if (entity.importance === undefined) {
      entity.importance = 5;
      modified = true;
    }

    if (modified) updated++;
  }

  // Same for relations
  for (const relation of graph.relations) {
    if (!relation.createdAt) {
      relation.createdAt = new Date().toISOString();
    }
    if (!relation.lastModified) {
      relation.lastModified = relation.createdAt;
    }
  }

  await ctx.storage.saveGraph({ ...graph, entities: [...graph.entities], relations: [...graph.relations] });

  console.log(`Updated ${updated} entities with missing fields`);
}
```

### Tag Normalization Migration

If tags need to be normalized to lowercase:

```typescript
import { ManagerContext } from '@danielsimonjr/memoryjs';
async function normalizeAllTags(storagePath: string) {
  const ctx = new ManagerContext(storagePath);
  const graph = await ctx.storage.loadGraph();

  let normalized = 0;

  for (const entity of graph.entities) {
    if (entity.tags && entity.tags.length > 0) {
      const originalTags = [...entity.tags];
      entity.tags = entity.tags.map(tag => tag.toLowerCase().trim());

      // Remove duplicates after normalization
      entity.tags = [...new Set(entity.tags)];

      if (JSON.stringify(originalTags) !== JSON.stringify(entity.tags)) {
        normalized++;
      }
    }
  }

  await ctx.storage.saveGraph({ ...graph, entities: [...graph.entities], relations: [...graph.relations] });

  console.log(`Normalized tags in ${normalized} entities`);
}
```

### Observation Deduplication

Remove duplicate observations:

```typescript
import { ManagerContext } from '@danielsimonjr/memoryjs';
async function deduplicateObservations(storagePath: string) {
  const ctx = new ManagerContext(storagePath);
  const graph = await ctx.storage.loadGraph();

  let deduped = 0;

  for (const entity of graph.entities) {
    const originalCount = entity.observations.length;
    entity.observations = [...new Set(entity.observations)];

    if (entity.observations.length < originalCount) {
      deduped += originalCount - entity.observations.length;
    }
  }

  await ctx.storage.saveGraph({ ...graph, entities: [...graph.entities], relations: [...graph.relations] });

  console.log(`Removed ${deduped} duplicate observations`);
}
```

---

## Storage-Shape & Constructor Changes (v1.14.0 → v2.9.0)

The "knowledge-graph-as-core convergence" batch decomposes several
agent-memory managers from opaque JSON-blob observations into real
graph structure (entities + relations), and adds stable entity identity.
**All of this is backwards-compatible and mostly automatic** — no
migration script is required for normal usage. This section documents
what changed under the hood and the one case (direct construction of
`ProcedureManager` / `SessionCheckpointManager` outside `ManagerContext`)
that needs a one-line update.

### Legacy blob auto-migration (lazy, on read)

Three agent-memory managers used to store their state as a single JSON
blob inside an observation string. They now persist it as first-class
entities linked by relations, which makes the content queryable and
traversable (searchable by `SearchManager`, walkable by `GraphTraversal`,
etc.):

| Manager | Old shape | New shape |
|---|---|---|
| `ProcedureStore` / `ProcedureManager` | `[procedure-steps]:` / `[procedure-meta]:` JSON observations | `procedure-step` entities (`${procId}::step-${order}`) linked via `has_step` / `precedes` / `has_fallback`; a name that differs from the id is a `procedure-name` companion (`${procId}::name`) linked by `has_name` |
| `WorkThreadManager` | Entire thread as one `JSON.stringify` observation | Scalar `[title]` / `[status]` / `[owner]` / `[priority]` / `[created-at]` / `[updated-at]` lines + `[meta]:` key=value lines; `parentId`/`blockedBy` rehydrated from `child_of` / `blocked_by` relations |
| `SessionCheckpointManager` | `[CHECKPOINT] {json}` observations | `session-checkpoint` entities (`parentId` = session) with `[session-id]` / `[label]` / `[created-at]` scalar lines + per-item `[working-memory]` / `[decay]` / `[meta]` lines, linked via `has_checkpoint` + `snapshots` |

You do not need to do anything: legacy blob entities are detected and
migrated **automatically the first time they're read** (`ProcedureStore.load()`,
`WorkThreadManager.load()`, checkpoint reads). The old `decodeProcedure` /
`decodeLegacyWorkThread` / `decodeLegacyCheckpoint` decoders remain
exported (`@deprecated`) for anything that still needs to read the raw
legacy encoding directly.

If you'd rather migrate everything up front (e.g. before a bulk export,
or to avoid the one-time per-entity migration cost on first read), each
manager exports a bulk migrator:

```typescript
import { ManagerContext } from '@danielsimonjr/memoryjs';
import {
  migrateLegacyProcedures,
  migrateLegacyWorkThreads,
  migrateLegacySessionCheckpoints,
} from '@danielsimonjr/memoryjs';

const ctx = new ManagerContext('./agent-memory.jsonl');

const proceduresMigrated = await migrateLegacyProcedures(
  ctx.entityManager,
  ctx.relationManager,
);
const threadsMigrated = await migrateLegacyWorkThreads(ctx.storage);
const checkpointsMigrated = await migrateLegacySessionCheckpoints(
  ctx.entityManager,
  ctx.relationManager,
);

console.log({ proceduresMigrated, threadsMigrated, checkpointsMigrated });
```

Each returns the count of legacy records it converted. Running them
again is a no-op (nothing left to migrate).

### SQLite `id` column auto-migration

`Entity.id` (a stable, opaque UUID assigned at creation and preserved
across updates/renames) is new in this batch. Existing SQLite databases
gain the `id` column automatically at `SQLiteStorage` construction —
existing rows backfill with `NULL` and new rows get a `crypto.randomUUID()`
value going forward. JSONL entities pick up `id` the next time they're
created or rewritten. No action required; `name` remains the public key
that all existing code should keep using.

### `ProcedureManager` / `SessionCheckpointManager` direct-construction changes

**If you use `ManagerContext` (`ctx.procedureManager`, `ctx.agentMemory()`),
nothing changes** — the facade was updated to pass the new constructor
arguments for you.

If you construct either manager directly (bypassing `ManagerContext`),
update the call site:

```typescript
// ProcedureManager — now takes EntityManager + RelationManager instead of
// a storage handle, since procedures persist as graph structure.
// Before:
// const procedures = new ProcedureManager(storage);
// After:
import { ProcedureManager } from '@danielsimonjr/memoryjs';
const procedures = new ProcedureManager(
  ctx.entityManager,
  ctx.relationManager,
  { successRateAlpha: 0.2 }, // optional config, unchanged defaults
);

// SessionCheckpointManager — gained EntityManager + RelationManager
// parameters (checkpoints persist as `session-checkpoint` entities).
// Before:
// const checkpoints = new SessionCheckpointManager(storage, workingMemoryManager, decayEngine);
// After:
import { SessionCheckpointManager } from '@danielsimonjr/memoryjs';
const checkpoints = new SessionCheckpointManager(
  ctx.storage,
  ctx.agentMemory().workingMemory,
  ctx.agentMemory().decayEngine,
  ctx.entityManager,
  ctx.relationManager,
);
```

`WorkThreadManager`'s constructor is unchanged (`new WorkThreadManager(storage)`)
— only its internal storage shape changed.

---

## 4.5 → next

These changes apply when you move from 4.5.0 to the next release.

### `skillPublishRoot` defaults to `process.cwd()`

`ctx.skillPublisher` now confines every publish and import directory to a root.
The default root is `process.cwd()`. If your code publishes skills outside the
working directory, set the root explicitly:

```typescript
import { ManagerContext } from '@danielsimonjr/memoryjs';
const ctx = new ManagerContext({
  storagePath: './memory.jsonl',
  skillPublishRoot: '/srv/agent-skills',
});
```

Publishes outside the root fail with a `ValidationError` (`dir:<reason>`). See
[SECURITY_GUIDE.md](./SECURITY_GUIDE.md#recursa-hardening).

### Learning loop routes large runs to the recursive learner

`ctx.learningLoop` sends runs with more than `MEMORY_LEARNING_LEAF_THRESHOLD`
tasks (default `20`) to the recursive learner. Smaller runs stay on the leaf
learner. This routing is new in the Recursa learning work. Set the variable, or
pass `opts.leafThreshold`, to change it.

### `loadForContext` has additive options

`KnowledgeRepository.loadForContext` accepts two new optional fields:

- `includeSkillIds`: skill ids that are always loaded for their task.
- `maxSkills`: cap on loaded skills (default `20`).

Existing calls are unchanged. Ordering is instructions, then skills, then failure lessons.

---

## Behavioral Changes (post-v2.9.0)

The changes in this section are **behavioral**, not purely additive — check
them if your integration relies on the old shape.

### `UpdateEntitySchema` now strips unknown keys (Sec7)

`EntityManager.updateEntity(name, updates)` validates `updates` against
`UpdateEntitySchema` before applying it. Previously that schema ended in
`.passthrough()`, so any extra top-level key you passed — typos, fields from
a future schema version, internal-looking names like `isLatest` or
`supersededBy` — flowed straight through `sanitizeObject` (which only strips
`__proto__`/`constructor`/`prototype`) into the live entity via
`Object.assign`. The schema now ends in `.strip()`: known fields validate as
before, but **any key not in the explicit allow-list is silently dropped
before the update is applied** — it never reaches the entity, and
`GovernancePolicy.canUpdate` (which checks the pre-merge entity) can no
longer be bypassed by smuggling a field through an unknown key.

```typescript
// Before: 'randomField' and the (unintentional) 'isLatest: false' would
// both have been written onto the entity.
// After: only 'observations' is applied; the other two keys are dropped.
const update: Partial<import('@danielsimonjr/memoryjs').Entity> & Record<string, unknown> = {
  observations: ['Promoted to Staff Engineer'],
  randomField: 'oops',   // dropped — not in the schema
  isLatest: false,       // dropped unless you intend to touch versioning fields directly
};
await ctx.entityManager.updateEntity('Alice', update);
```

**If your integration relied on passthrough** (e.g. storing ad-hoc metadata
via `updateEntity` with a key not in `UpdateEntitySchema`), that data is now
silently dropped instead of silently persisted. Two callers of this
distinction were already unaffected before/after: subclass-manager record
fields (`heuristicRecord`, `procedureRecord`-style `z.unknown()` fields) are
in the allow-list, so structured subclass state still round-trips. If you
need a genuinely new field accepted, add it to `UpdateEntitySchema` in
`src/utils/schemas.ts` rather than relying on passthrough.

### Batch mutations now fire per-item events, not just `graph:saved` (S2)

Delta persistence changed *what storage does internally* for
`createEntities` / `deleteEntities` / relation batch operations — they now
append/remove via targeted storage primitives (`appendEntities`,
`appendRelations`, etc.) instead of deep-copying and rewriting the whole
graph via `saveGraph`. The visible consequence: **event listeners that only
subscribed to `graph:saved` and derived per-entity state from a full-graph
diff will now also see (or need to also see) per-item events** —
`entity:created` fires once per entity in a batch create,
`entity:deleted` once per entity in a batch delete, `relation:created` /
`relation:deleted` similarly for relation batches. `graph:saved` still
fires, but now **only** for genuinely full-graph writes (import/restore),
not for ordinary CRUD.

```typescript
declare const tfidfIndex: import('@danielsimonjr/memoryjs').TFIDFIndexManager;
declare function rebuildEverythingFromScratch(): void;
// Before (before 3.0.0): a batch createEntities([...10 entities]) emitted
// ONE graph:saved and nothing else — listeners had to diff the whole graph
// to find out what changed.
// After: it emits TEN entity:created events (one per entity) and no
// graph:saved at all.

ctx.storage.events.on('entity:created', (event) => {
  // Now fires once per entity in a batch create — was previously silent
  // (only graph:saved fired) unless you were also listening there.
  // Update the TF-IDF index for event.entity (TFIDFEventSync does this for you)
  void event;
});

ctx.storage.events.on('graph:saved', () => {
  // Now fires ONLY for true full-graph writes (import, restore) — no
  // longer a catch-all for every mutation. If your handler assumed it
  // fired on every write, it will now miss ordinary CRUD entirely.
  rebuildEverythingFromScratch();
});
```

**Action required only if** a listener (i) subscribed solely to
`graph:saved` to catch *all* mutations (switch it to also listen for the
per-item events, or to both), or (ii) assumed batch operations fired exactly
one event regardless of batch size (per-item event counts now scale with
the batch). Built-in consumers (`TFIDFEventSync`, `GraphRankPrior`,
columnar observation store) were updated as part of this same change and
require no action.

### The `local` embedding provider loads `@huggingface/transformers`

`LocalEmbeddingService` loads Transformers.js from the package
`@huggingface/transformers` (`^4.3.1`). It does not load
`@xenova/transformers`. The package is an optional peer dependency in
`package.json`, so your package manager does not install it.

**Action required if** you use the `local` provider, which is the default
`MEMORY_EMBEDDING_PROVIDER`. Install the new package:

```bash
bun add @huggingface/transformers
```

You can remove `@xenova/transformers`. The model ID (`Xenova/all-MiniLM-L6-v2`)
and the model file (`onnx/model_quantized.onnx`, 8-bit weights) do not change.
Stored vectors keep their model name, so they stay in use. The ONNX runtime
changes. In a measurement on one text, the cosine similarity between the
vectors of the old and the new runtime was 0.998.

---

## Migrating from Other Solutions

### From Neo4j

```text
import { ManagerContext } from '@danielsimonjr/memoryjs';
import neo4j from 'neo4j-driver';

async function migrateFromNeo4j(
  neo4jUri: string,
  neo4jUser: string,
  neo4jPassword: string,
  targetPath: string
) {
  // 1. Connect to Neo4j
  const driver = neo4j.driver(neo4jUri, neo4j.auth.basic(neo4jUser, neo4jPassword));
  const session = driver.session();

  const ctx = new ManagerContext(targetPath);

  try {
    // 2. Export nodes
    console.log('Exporting nodes...');
    const nodesResult = await session.run(`
      MATCH (n)
      RETURN n, labels(n) as labels
    `);

    const entities = nodesResult.records.map(record => {
      const node = record.get('n');
      const labels = record.get('labels');

      return {
        name: node.properties.name || node.properties.id || `node_${node.identity.toString()}`,
        entityType: labels[0] || 'node',
        observations: Object.entries(node.properties)
          .filter(([key]) => key !== 'name' && key !== 'id')
          .map(([key, value]) => `${key}: ${value}`),
        tags: labels.map((l: string) => l.toLowerCase()),
        importance: 5
      };
    });

    await ctx.entityManager.createEntities(entities);
    console.log(`Migrated ${entities.length} nodes`);

    // 3. Export relationships
    console.log('Exporting relationships...');
    const relsResult = await session.run(`
      MATCH (a)-[r]->(b)
      RETURN a.name as from, b.name as to, type(r) as type
    `);

    const relations = relsResult.records.map(record => ({
      from: record.get('from'),
      to: record.get('to'),
      relationType: record.get('type').toLowerCase()
    }));

    await ctx.relationManager.createRelations(relations);
    console.log(`Migrated ${relations.length} relationships`);

  } finally {
    await session.close();
    await driver.close();
  }
}
```

### From JSON-LD

```typescript
import { ManagerContext } from '@danielsimonjr/memoryjs';
import { promises as fs } from 'fs';

interface JsonLdNode {
  '@id': string;
  '@type'?: string | string[];
  [key: string]: unknown;
}

async function migrateFromJsonLd(jsonLdPath: string, targetPath: string) {
  const data = JSON.parse(await fs.readFile(jsonLdPath, 'utf-8'));
  const ctx = new ManagerContext(targetPath);

  const nodes: JsonLdNode[] = Array.isArray(data['@graph']) ? data['@graph'] : [data];

  // Extract entities
  const entities = nodes.map(node => {
    const typeArray = Array.isArray(node['@type']) ? node['@type'] : [node['@type'] || 'Thing'];

    return {
      name: node['@id'],
      entityType: typeArray[0],
      observations: Object.entries(node)
        .filter(([key]) => !key.startsWith('@'))
        .map(([key, value]) => `${key}: ${JSON.stringify(value)}`),
      tags: typeArray.map(t => t.toLowerCase())
    };
  });

  await ctx.entityManager.createEntities(entities);

  // Extract relations from properties that are references
  const relations: Array<{ from: string; to: string; relationType: string }> = [];

  for (const node of nodes) {
    for (const [key, value] of Object.entries(node)) {
      if (key.startsWith('@')) continue;

      // Check if value is a reference
      if (typeof value === 'object' && value !== null && '@id' in value) {
        relations.push({
          from: node['@id'],
          to: (value as { '@id': string })['@id'],
          relationType: key
        });
      }
    }
  }

  await ctx.relationManager.createRelations(relations);

  console.log(`Migrated ${entities.length} entities and ${relations.length} relations`);
}
```

### From RDF/Turtle

```text
import { ManagerContext } from '@danielsimonjr/memoryjs';
import { Parser, Store, Quad } from 'n3';

async function migrateFromRdf(rdfPath: string, targetPath: string) {
  const rdfData = await fs.readFile(rdfPath, 'utf-8');
  const parser = new Parser();
  const store = new Store();

  // Parse RDF
  const quads = parser.parse(rdfData);
  store.addQuads(quads);

  const ctx = new ManagerContext(targetPath);

  // Get unique subjects
  const subjects = new Set<string>();
  for (const quad of store.getQuads(null, null, null, null)) {
    subjects.add(quad.subject.value);
  }

  // Create entities from subjects
  const entities = [];
  for (const subject of subjects) {
    const predicates = store.getQuads(subject, null, null, null);

    // Find type
    const typeQuad = predicates.find(q =>
      q.predicate.value === 'http://www.w3.org/1999/02/22-rdf-syntax-ns#type'
    );
    const entityType = typeQuad?.object.value.split(/[#\/]/).pop() || 'Thing';

    // Collect observations
    const observations = predicates
      .filter(q => q.predicate.value !== 'http://www.w3.org/1999/02/22-rdf-syntax-ns#type')
      .filter(q => q.object.termType === 'Literal')
      .map(q => {
        const predName = q.predicate.value.split(/[#\/]/).pop();
        return `${predName}: ${q.object.value}`;
      });

    entities.push({
      name: subject.split(/[#\/]/).pop() || subject,
      entityType,
      observations
    });
  }

  await ctx.entityManager.createEntities(entities);

  // Create relations from object properties
  const relations = [];
  for (const quad of store.getQuads(null, null, null, null)) {
    if (quad.object.termType === 'NamedNode' &&
        quad.predicate.value !== 'http://www.w3.org/1999/02/22-rdf-syntax-ns#type') {
      relations.push({
        from: quad.subject.value.split(/[#\/]/).pop() || quad.subject.value,
        to: quad.object.value.split(/[#\/]/).pop() || quad.object.value,
        relationType: quad.predicate.value.split(/[#\/]/).pop() || 'related_to'
      });
    }
  }

  await ctx.relationManager.createRelations(relations);

  console.log(`Migrated ${entities.length} entities and ${relations.length} relations`);
}
```

### From Notion

```text
import { ManagerContext } from '@danielsimonjr/memoryjs';
import { Client } from '@notionhq/client';

async function migrateFromNotion(
  notionToken: string,
  databaseId: string,
  targetPath: string
) {
  const notion = new Client({ auth: notionToken });
  const ctx = new ManagerContext(targetPath);

  // Query all pages from database
  let hasMore = true;
  let startCursor: string | undefined;
  // Shape of the Notion page and property fields this script reads
  type NotionProperty = { type: string; title?: Array<{ plain_text: string }>; multi_select?: Array<{ name: string }> };
  type NotionPage = { id: string; properties: Record<string, NotionProperty> };
  const allPages: NotionPage[] = [];

  while (hasMore) {
    const response = await notion.databases.query({
      database_id: databaseId,
      start_cursor: startCursor
    });

    allPages.push(...response.results);
    hasMore = response.has_more;
    startCursor = response.next_cursor || undefined;
  }

  // Convert to entities
  const entities = allPages.map(page => {
    const properties = page.properties;

    // Extract title
    const titleProp = Object.values(properties).find((p) => p.type === 'title');
    const title = titleProp?.title?.[0]?.plain_text || page.id;

    // Extract other properties as observations
    const observations: string[] = [];
    for (const [key, prop] of Object.entries(properties)) {
      if (prop.type === 'title') continue;

      let value: string | null = null;

      switch (prop.type) {
        case 'rich_text':
          value = prop.rich_text?.[0]?.plain_text;
          break;
        case 'number':
          value = prop.number?.toString();
          break;
        case 'select':
          value = prop.select?.name;
          break;
        case 'multi_select':
          value = prop.multi_select?.map((s) => s.name).join(', ');
          break;
        case 'date':
          value = prop.date?.start;
          break;
        case 'checkbox':
          value = prop.checkbox?.toString();
          break;
      }

      if (value) {
        observations.push(`${key}: ${value}`);
      }
    }

    // Extract tags from multi-select properties
    const tags: string[] = [];
    for (const [key, prop] of Object.entries(properties) as [string, any][]) {
      if (prop.type === 'multi_select') {
        tags.push(...prop.multi_select.map((s) => s.name.toLowerCase()));
      }
    }

    return {
      name: title,
      entityType: 'notion_page',
      observations,
      tags: ['notion', ...tags]
    };
  });

  await ctx.entityManager.createEntities(entities);

  console.log(`Migrated ${entities.length} pages from Notion`);
}
```

---

## Breaking Changes Reference

### Version 1.1.0

No breaking changes from 1.0.x.

### Version 1.0.0

Initial release - no prior versions.

### Future Breaking Changes

When breaking changes occur, they will be documented here with:

1. Description of the change
2. Reason for the change
3. Migration path
4. Code examples

---

## Migration Scripts

### Complete Migration Script Template

```typescript
#!/usr/bin/env tsx
/**
 * Migration Script Template
 * Usage: npx tsx migrate.ts --source ./old.jsonl --target ./new.db
 */

import { ManagerContext, createStorageFromPath } from '@danielsimonjr/memoryjs';
import { parseArgs } from 'util';
import { existsSync, copyFileSync } from 'fs';

interface MigrationOptions {
  source: string;
  target: string;
  dryRun?: boolean;
  backup?: boolean;
}

async function migrate(options: MigrationOptions) {
  console.log('=== MemoryJS Migration ===\n');

  // Validate source exists
  if (!existsSync(options.source)) {
    throw new Error(`Source file not found: ${options.source}`);
  }

  // Create backup if requested
  if (options.backup) {
    const backupPath = `${options.source}.backup.${Date.now()}`;
    copyFileSync(options.source, backupPath);
    console.log(`Backup created: ${backupPath}`);
  }

  // Load source data
  console.log(`Loading from: ${options.source}`);
  const sourceStorage = createStorageFromPath(options.source);
  const graph = await sourceStorage.loadGraph();

  console.log(`  Entities: ${graph.entities.length}`);
  console.log(`  Relations: ${graph.relations.length}`);

  // Apply migrations
  console.log('\nApplying migrations...');

  // Migration 1: Normalize tags
  let tagsNormalized = 0;
  for (const entity of graph.entities) {
    if (entity.tags) {
      const original = [...entity.tags];
      entity.tags = entity.tags.map(t => t.toLowerCase().trim());
      entity.tags = [...new Set(entity.tags)];
      if (JSON.stringify(original) !== JSON.stringify(entity.tags)) {
        tagsNormalized++;
      }
    }
  }
  console.log(`  Tags normalized: ${tagsNormalized} entities`);

  // Migration 2: Add missing timestamps
  let timestampsAdded = 0;
  const now = new Date().toISOString();
  for (const entity of graph.entities) {
    if (!entity.createdAt) {
      entity.createdAt = now;
      timestampsAdded++;
    }
    if (!entity.lastModified) {
      entity.lastModified = entity.createdAt;
    }
  }
  console.log(`  Timestamps added: ${timestampsAdded} entities`);

  // Dry run check
  if (options.dryRun) {
    console.log('\n[DRY RUN] No changes written');
    return;
  }

  // Save to target
  console.log(`\nSaving to: ${options.target}`);
  const targetStorage = createStorageFromPath(options.target);
  await targetStorage.saveGraph({ ...graph, entities: [...graph.entities], relations: [...graph.relations] });

  // Verify
  console.log('Verifying...');
  const verify = await targetStorage.loadGraph();

  if (verify.entities.length !== graph.entities.length) {
    throw new Error('Entity count mismatch!');
  }
  if (verify.relations.length !== graph.relations.length) {
    throw new Error('Relation count mismatch!');
  }

  console.log('\n✓ Migration completed successfully');
}

// CLI interface
const { values } = parseArgs({
  options: {
    source: { type: 'string', short: 's' },
    target: { type: 'string', short: 't' },
    'dry-run': { type: 'boolean' },
    backup: { type: 'boolean', short: 'b' }
  }
});

if (!values.source || !values.target) {
  console.error('Usage: npx tsx migrate.ts --source <path> --target <path> [--dry-run] [--backup]');
  process.exit(1);
}

migrate({
  source: values.source,
  target: values.target,
  dryRun: values['dry-run'],
  backup: values.backup
}).catch(err => {
  console.error('Migration failed:', err.message);
  process.exit(1);
});
```

---

## Rollback Procedures

### Automatic Backup Restore

```typescript
import { ManagerContext } from '@danielsimonjr/memoryjs';
async function rollback(ctx: ManagerContext, backupId: string) {
  console.log(`Rolling back to backup: ${backupId}`);

  // List available backups
  const backups = await ctx.ioManager.listBackups();
  const backup = backups.find(b => b.filePath === backupId);

  if (!backup) {
    throw new Error(`Backup not found: ${backupId}`);
  }

  // Create a backup of current state before rollback
  const preRollbackBackup = await ctx.ioManager.createBackup({
    description: `Pre-rollback backup before restoring ${backupId}`
  });

  console.log(`Pre-rollback backup created: ${preRollbackBackup.path}`);

  // Restore
  await ctx.ioManager.restoreFromBackup(backupId);

  console.log('Rollback completed');
}
```

### Manual Rollback

```typescript
import { copyFileSync, existsSync } from 'fs';

function manualRollback(currentPath: string, backupPath: string) {
  if (!existsSync(backupPath)) {
    throw new Error(`Backup file not found: ${backupPath}`);
  }

  // Create safety backup
  const safetyPath = `${currentPath}.pre-rollback.${Date.now()}`;
  copyFileSync(currentPath, safetyPath);
  console.log(`Safety backup: ${safetyPath}`);

  // Restore from backup
  copyFileSync(backupPath, currentPath);
  console.log(`Restored from: ${backupPath}`);
}
```

---

## Testing Migrations

### Migration Test Template

```typescript
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { ManagerContext } from '@danielsimonjr/memoryjs';
import { mkdtempSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
declare function migrateJSONLtoSQLite(jsonlPath: string, sqlitePath: string): Promise<void>;
declare function normalizeAllTags(storagePath: string): Promise<void>;

describe('Migration Tests', () => {
  let testDir: string;

  beforeEach(() => {
    testDir = mkdtempSync(join(tmpdir(), 'migration-test-'));
  });

  afterEach(() => {
    rmSync(testDir, { recursive: true });
  });

  it('should migrate JSONL to SQLite preserving all data', async () => {
    const jsonlPath = join(testDir, 'source.jsonl');
    const sqlitePath = join(testDir, 'target.db');

    // Create source data
    const sourceCtx = new ManagerContext(jsonlPath);
    await sourceCtx.entityManager.createEntities([
      { name: 'Test1', entityType: 'test', observations: ['obs1'], tags: ['tag1'], importance: 5 },
      { name: 'Test2', entityType: 'test', observations: ['obs2'], tags: ['tag2'], importance: 7 }
    ]);
    await sourceCtx.relationManager.createRelations([
      { from: 'Test1', to: 'Test2', relationType: 'related' }
    ]);

    // Run migration
    await migrateJSONLtoSQLite(jsonlPath, sqlitePath);

    // Verify
    const targetCtx = new ManagerContext(sqlitePath);
    const entities = await targetCtx.entityManager.listEntities();
    const relations = (await targetCtx.storage.loadGraph()).relations;

    expect(entities).toHaveLength(2);
    expect(relations).toHaveLength(1);

    const test1 = entities.find(e => e.name === 'Test1');
    expect(test1?.observations).toContain('obs1');
    expect(test1?.tags).toContain('tag1');
    expect(test1?.importance).toBe(5);
  });

  it('should normalize tags during migration', async () => {
    const path = join(testDir, 'test.jsonl');

    // Create with mixed case tags
    const ctx = new ManagerContext(path);
    const graph = { ...(await ctx.storage.loadGraph()), entities: [] as import('@danielsimonjr/memoryjs').Entity[] };
    graph.entities.push({
      name: 'Test',
      entityType: 'test',
      observations: [],
      tags: ['TAG1', 'Tag2', 'tag1']  // Mixed case, duplicate
    });
    await ctx.storage.saveGraph({ ...graph, entities: [...graph.entities], relations: [...graph.relations] });

    // Run normalization
    await normalizeAllTags(path);

    // Verify
    const after = await ctx.storage.loadGraph();
    const entity = after.entities.find(e => e.name === 'Test');

    expect(entity?.tags).toEqual(['tag1', 'tag2']);  // Lowercase, deduplicated
  });
});
```

### Validation Checklist

After any migration, verify:

- [ ] Entity count matches
- [ ] Relation count matches
- [ ] All entity fields preserved (name, type, observations, tags, importance, timestamps)
- [ ] All relation fields preserved (from, to, type, timestamps)
- [ ] Search functionality works
- [ ] Hierarchy relationships intact
- [ ] Tag aliases preserved
- [ ] Saved searches work

---

**Document Version**: 1.0
**Last Updated**: 2026-11-06
