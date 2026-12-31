[MemoryJS Reference](../../index.md) / [agent](index.md) / SynthesisResult

# SynthesisResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/CollaborativeSynthesis.ts:77`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/CollaborativeSynthesis.ts#L77)

**Usage**

```ts
interface SynthesisResult
```

Result of a collaborative synthesis operation.

## Import

```ts
import type { SynthesisResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SynthesisResult
```

## Public Members

<a id="member-seedentity"></a>
- `seedEntity: string` — Name of the seed entity used as the traversal start point
<a id="member-neighbors"></a>
- `neighbors: ScoredEntity[]` — Neighbor entities that passed the salience filter, sorted by score descending
<a id="member-synthesizedobservations"></a>
- `synthesizedObservations: string[]` — Synthesized observation strings grouped by entity type
<a id="member-traversedcount"></a>
- `traversedCount: number` — Total number of entities visited during traversal (excluding seed)
<a id="member-filteredcount"></a>
- `filteredCount: number` — Number of entities filtered out due to low salience
<a id="member-conflicts"></a>
- `conflicts: ConflictView[]` — Multi-agent conflicts detected among the neighbors (η.5.5.a). Each entry describes a logical entity with competing versions from different agents. Empty array when no conflicts exist (single-agent case).

## See Also

[`CollaborativeSynthesis`](CollaborativeSynthesis.md) · [`CollaborativeSynthesisConfig`](CollaborativeSynthesisConfig.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/CollaborativeSynthesis.ts#L77`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/CollaborativeSynthesis.ts#L77)

<!-- END GENERATED -->
