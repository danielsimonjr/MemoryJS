[MemoryJS Reference](../../index.md) / [agent](index.md) / DistillationConfig

# DistillationConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/DistillationPolicy.ts:37`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DistillationPolicy.ts#L37)

**Usage**

```ts
interface DistillationConfig
```

Configuration for a distillation policy run.

## Import

```ts
import type { DistillationConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface DistillationConfig
```

## Public Members

<a id="member-minscore"></a>
- `minScore?: number` — Minimum distilled score to keep (default: 0.3)
<a id="member-maxmemories"></a>
- `maxMemories?: number` — Maximum memories to return (default: 50)
<a id="member-taskdescription"></a>
- `taskDescription?: string` — Current task description for relevance scoring
<a id="member-sessionid"></a>
- `sessionId?: string` — Current session ID for recency weighting
<a id="member-querykeywords"></a>
- `queryKeywords?: string[]` — Keywords from the query for term overlap scoring
<a id="member-recencyweight"></a>
- `recencyWeight?: number` — Weight for recency in distillation score (default: 0.3)
<a id="member-relevanceweight"></a>
- `relevanceWeight?: number` — Weight for term overlap in distillation score (default: 0.4)
<a id="member-importanceweight"></a>
- `importanceWeight?: number` — Weight for base importance in distillation score (default: 0.3)

## See Also

[`CompositeDistillationPolicy`](CompositeDistillationPolicy.md) · [`DefaultDistillationPolicy`](DefaultDistillationPolicy.md) · [`DistilledMemory`](DistilledMemory.md) · [`IDistillationPolicy`](IDistillationPolicy.md) · [`NoOpDistillationPolicy`](NoOpDistillationPolicy.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DistillationPolicy.ts#L37`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DistillationPolicy.ts#L37)

<!-- END GENERATED -->
