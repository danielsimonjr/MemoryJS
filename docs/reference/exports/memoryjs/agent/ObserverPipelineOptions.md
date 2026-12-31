[MemoryJS Reference](../../index.md) / [agent](index.md) / ObserverPipelineOptions

# ObserverPipelineOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ObserverPipeline.ts:40`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ObserverPipeline.ts#L40)

**Usage**

```ts
interface ObserverPipelineOptions
```

Configuration options for the ObserverPipeline.

## Import

```ts
import type { ObserverPipelineOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ObserverPipelineOptions
```

## Public Members

<a id="member-minimportancethreshold"></a>
- `minImportanceThreshold?: number` — Minimum importance threshold; observations below this are dropped (default: 0.3)
<a id="member-autotag"></a>
- `autoTag?: boolean` — Automatically tag entities based on observation content (default: true)
<a id="member-autoroute"></a>
- `autoRoute?: boolean` — Automatically suggest entity type routing (default: false)
<a id="member-categorypatterns"></a>
- `categoryPatterns?: Record<string, RegExp>` — Custom category patterns to override or extend defaults

## See Also

[`ObservationScore`](ObservationScore.md) · [`ObserverPipeline`](ObserverPipeline.md) · [`ObserverPipelineStats`](ObserverPipelineStats.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ObserverPipeline.ts#L40`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ObserverPipeline.ts#L40)

<!-- END GENERATED -->
