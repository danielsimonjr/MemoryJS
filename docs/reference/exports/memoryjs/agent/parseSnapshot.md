[MemoryJS Reference](../../index.md) / [agent](index.md) / parseSnapshot

# parseSnapshot

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphSchemas.ts:85`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphSchemas.ts#L85)

**Usage**

```ts
parseSnapshot(input)
```

Parse an imported snapshot. Absent `condition` / `guidance` / `pitfalls` fields normalize to `null` (PG-02 / A11) and are reported as `missing-attribute` warnings on the `ok` branch so callers can surface them without failing the import.

## Import

```ts
import { parseSnapshot } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function parseSnapshot(input: unknown): { ok: true; value: PGSnapshot; diagnostics: PGDiagnostic[]; } | { ok: false; diagnostics: PGDiagnostic[]; }
```

## See Also

[`parseEditSet`](parseEditSet.md) · [`PG_LIMITS`](PG_LIMITS.md) · [`PGEdgeSchema`](PGEdgeSchema.md) · [`PGEditSetSchema`](PGEditSetSchema.md) · [`PGNodeSchema`](PGNodeSchema.md) · [`PGSnapshotSchema`](PGSnapshotSchema.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphSchemas.ts#L85`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphSchemas.ts#L85)

<!-- END GENERATED -->
