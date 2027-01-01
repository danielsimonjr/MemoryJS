[MemoryJS Reference](../../index.md) / [types](index.md) / MergeResult

# MergeResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:2178`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L2178)

**Usage**

```ts
interface MergeResult
```

Result of a memory merge operation.

## Import

```ts
import type { MergeResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface MergeResult
```

## Public Members

<a id="member-survivor"></a>
- `survivor: AgentEntity` — The surviving merged entity
<a id="member-mergedentities"></a>
- `mergedEntities: string[]` — Names of entities that were merged
<a id="member-mergedcount"></a>
- `mergedCount: number` — Number of entities merged
<a id="member-strategy"></a>
- `strategy: MemoryMergeStrategy` — Strategy used for merge
<a id="member-observationcount"></a>
- `observationCount: number` — Combined observation count after dedup

## Examples

**In[1]:=**
```ts
const result = await pipeline.mergeMemories(['ent1', 'ent2'], 'newest');
console.log(`Survivor: ${result.survivor.name}`);
console.log(`Merged ${result.mergedCount} entities`);
```
*Not executed during generation.*

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L2178`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L2178)

<!-- END GENERATED -->
