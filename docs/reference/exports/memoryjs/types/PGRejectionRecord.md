[MemoryJS Reference](../../index.md) / [types](index.md) / PGRejectionRecord

# PGRejectionRecord

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/proceduralGraph.ts:198`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/proceduralGraph.ts#L198)

**Usage**

```ts
interface PGRejectionRecord
```

A record of a rejected edit proposal, with the reason and the diagnostics.

## Import

```ts
import type { PGRejectionRecord } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface PGRejectionRecord
```

## Public Members

<a id="member-graphid"></a>
- `graphId?: string` — Graph the rejection belongs to. Optional for records written before this field existed; backings fall back to resolving it from `retainedRevisionId` when absent.
<a id="member-runid"></a>
- `runId: string` — *Unverified: no doc comment*
<a id="member-round"></a>
- `round: number` — *Unverified: no doc comment*
<a id="member-proposaldigest"></a>
- `proposalDigest: string` — *Unverified: no doc comment*
<a id="member-edits"></a>
- `edits: PGEditSet` — *Unverified: no doc comment*
<a id="member-candidatedigest"></a>
- `candidateDigest?: string` — *Unverified: no doc comment*
<a id="member-candidaterevisionid"></a>
- `candidateRevisionId?: string` — *Unverified: no doc comment*
<a id="member-reason"></a>
- `reason: "parse" | "structural" | "validation"` — *Unverified: no doc comment*
<a id="member-diagnostics"></a>
- `diagnostics: PGDiagnostic[]` — *Unverified: no doc comment*
<a id="member-candidatemean"></a>
- `candidateMean?: number` — *Unverified: no doc comment*
<a id="member-retainedmean"></a>
- `retainedMean: number | null` — *Unverified: no doc comment*
<a id="member-retainedrevisionid"></a>
- `retainedRevisionId: string` — *Unverified: no doc comment*
<a id="member-trajectoryrefs"></a>
- `trajectoryRefs: string[]` — *Unverified: no doc comment*
<a id="member-fingerprint"></a>
- `fingerprint: string` — *Unverified: no doc comment*
<a id="member-recordedat"></a>
- `recordedAt: string` — *Unverified: no doc comment*

## See Also

[`PG_BUILT_IN_RELATIONS`](PG_BUILT_IN_RELATIONS.md) · [`PGBuiltInRelation`](PGBuiltInRelation.md) · [`PGConstructionMode`](PGConstructionMode.md) · [`PGCyclePolicy`](PGCyclePolicy.md) · [`PGDiagnostic`](PGDiagnostic.md) · [`PGEdge`](PGEdge.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/proceduralGraph.ts#L198`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/proceduralGraph.ts#L198)

<!-- END GENERATED -->
