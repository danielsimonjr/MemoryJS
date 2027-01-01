[MemoryJS Reference](../../index.md) / [types](index.md) / PGHead

# PGHead

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/proceduralGraph.ts:165`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/proceduralGraph.ts#L165)

**Usage**

```ts
interface PGHead
```

The current accepted revision of a graph, with its digest and validation score.

## Import

```ts
import type { PGHead } from '@danielsimonjr/memoryjs';
```

## Details

- `headVersion` changes on each head update.

### TypeScript signatures

```ts
interface PGHead
```

## Public Members

<a id="member-graphid"></a>
- `graphId: string` — *Unverified: no doc comment*
<a id="member-revisionid"></a>
- `revisionId: string` — *Unverified: no doc comment*
<a id="member-headversion"></a>
- `headVersion: number` — *Unverified: no doc comment*
<a id="member-graphdigest"></a>
- `graphDigest: string` — *Unverified: no doc comment*
<a id="member-validationmean"></a>
- `validationMean: number | null` — *Unverified: no doc comment*
<a id="member-evaluationfingerprint"></a>
- `evaluationFingerprint: string | null` — *Unverified: no doc comment*
<a id="member-validationreportref"></a>
- `validationReportRef: string | null` — *Unverified: no doc comment*
<a id="member-updatedat"></a>
- `updatedAt: string` — *Unverified: no doc comment*

## See Also

[`PG_BUILT_IN_RELATIONS`](PG_BUILT_IN_RELATIONS.md) · [`PGBuiltInRelation`](PGBuiltInRelation.md) · [`PGConstructionMode`](PGConstructionMode.md) · [`PGCyclePolicy`](PGCyclePolicy.md) · [`PGDiagnostic`](PGDiagnostic.md) · [`PGEdge`](PGEdge.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/proceduralGraph.ts#L165`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/proceduralGraph.ts#L165)

<!-- END GENERATED -->
