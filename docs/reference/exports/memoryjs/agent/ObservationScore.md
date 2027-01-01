[MemoryJS Reference](../../index.md) / [agent](index.md) / ObservationScore

# ObservationScore

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ObserverPipeline.ts:22`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ObserverPipeline.ts#L22)

**Usage**

```ts
interface ObservationScore
```

Scored observation with metadata from the pipeline.

## Import

```ts
import type { ObservationScore } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ObservationScore
```

## Public Members

<a id="member-observation"></a>
- `observation: string` — The observation text
<a id="member-entityname"></a>
- `entityName: string` — Entity the observation belongs to
<a id="member-score"></a>
- `score: number` — Importance score (0-1)
<a id="member-category"></a>
- `category?: string` — Detected category (task, decision, fact, preference, etc.)
<a id="member-suggestedtags"></a>
- `suggestedTags?: string[]` — Auto-detected tags based on content
<a id="member-suggestedtype"></a>
- `suggestedType?: string` — Suggested entity type for routing

## See Also

[`ObserverPipeline`](ObserverPipeline.md) · [`ObserverPipelineOptions`](ObserverPipelineOptions.md) · [`ObserverPipelineStats`](ObserverPipelineStats.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ObserverPipeline.ts#L22`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ObserverPipeline.ts#L22)

<!-- END GENERATED -->
