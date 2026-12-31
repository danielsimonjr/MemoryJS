[MemoryJS Reference](../../index.md) / [agent](index.md) / parseEditSet

# parseEditSet

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphSchemas.ts:100`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphSchemas.ts#L100)

**Usage**

```ts
parseEditSet(raw)
```

Strict refiner-output parser (feature plan 9.4). Input must be a single raw JSON object — no fences, no surrounding prose.

## Import

```ts
import { parseEditSet } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function parseEditSet(raw: string): { ok: true; value: PGEditSet; } | { ok: false; diagnostics: PGDiagnostic[]; }
```

## See Also

[`parseSnapshot`](parseSnapshot.md) · [`PG_LIMITS`](PG_LIMITS.md) · [`PGEdgeSchema`](PGEdgeSchema.md) · [`PGEditSetSchema`](PGEditSetSchema.md) · [`PGNodeSchema`](PGNodeSchema.md) · [`PGSnapshotSchema`](PGSnapshotSchema.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphSchemas.ts#L100`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphSchemas.ts#L100)

<!-- END GENERATED -->
