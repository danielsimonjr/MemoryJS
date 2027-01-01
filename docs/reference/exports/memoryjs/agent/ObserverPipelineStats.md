[MemoryJS Reference](../../index.md) / [agent](index.md) / ObserverPipelineStats

# ObserverPipelineStats

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ObserverPipeline.ts:54`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ObserverPipeline.ts#L54)

**Usage**

```ts
interface ObserverPipelineStats
```

Processing statistics for the pipeline.

## Import

```ts
import type { ObserverPipelineStats } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ObserverPipelineStats
```

## Public Members

<a id="member-processed"></a>
- `processed: number` — Total observations processed
<a id="member-dropped"></a>
- `dropped: number` — Observations dropped below threshold
<a id="member-tagged"></a>
- `tagged: number` — Observations that triggered auto-tagging
<a id="member-routed"></a>
- `routed: number` — Observations that triggered auto-routing

## See Also

[`ObservationScore`](ObservationScore.md) · [`ObserverPipeline`](ObserverPipeline.md) · [`ObserverPipelineOptions`](ObserverPipelineOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ObserverPipeline.ts#L54`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ObserverPipeline.ts#L54)

<!-- END GENERATED -->
