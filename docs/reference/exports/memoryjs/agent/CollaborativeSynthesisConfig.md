[MemoryJS Reference](../../index.md) / [agent](index.md) / CollaborativeSynthesisConfig

# CollaborativeSynthesisConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/CollaborativeSynthesis.ts:20`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/CollaborativeSynthesis.ts#L20)

**Usage**

```ts
interface CollaborativeSynthesisConfig
```

Configuration for CollaborativeSynthesis.

## Import

```ts
import type { CollaborativeSynthesisConfig } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface CollaborativeSynthesisConfig
```

## Public Members

<a id="member-maxdepth"></a>
- `maxDepth?: number` — Maximum BFS depth to traverse from seed (default: 2)
<a id="member-minneighborsalience"></a>
- `minNeighborSalience?: number` — Minimum salience score for a neighbor to be included (default: 0.3)
<a id="member-maxneighbors"></a>
- `maxNeighbors?: number` — Maximum number of neighbor entities to include after scoring (default: 20)
<a id="member-relationtypes"></a>
- `relationTypes?: string[]` — If non-empty, only traverse relations of these types (default: all)

## See Also

[`CollaborativeSynthesis`](CollaborativeSynthesis.md) · [`SynthesisResult`](SynthesisResult.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/CollaborativeSynthesis.ts#L20`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/CollaborativeSynthesis.ts#L20)

<!-- END GENERATED -->
