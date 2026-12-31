[MemoryJS Reference](../../index.md) / [agent](index.md) / ReconstructiveMemoryConfig

# ReconstructiveMemoryConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/reconstruction/ReconstructiveMemory.ts:51`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/reconstruction/ReconstructiveMemory.ts#L51)

**Usage**

```ts
interface ReconstructiveMemoryConfig
```

Configuration for ReconstructiveMemory.

## Import

```ts
import type { ReconstructiveMemoryConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ReconstructiveMemoryConfig
```

## Public Members

<a id="member-llmprovider"></a>
- `llmProvider?: LLMProvider` — Optional LLM provider for distillation + answer synthesis.
<a id="member-snapshot"></a>
- `snapshot?: CTCGraphSnapshot` — Pre-existing graph snapshot to restore from.
<a id="member-backing"></a>
- `backing?: ReconstructiveBacking` — Optional live-store backing. When supplied, ingested memory is persisted into MemoryJS's episodic / semantic / topic modules (durable + searchable), and semantic similarity is reused for reconstruction routing. When absent, the facade runs the self-contained in-memory graph.

## See Also

[`ReconstructiveMemory`](ReconstructiveMemory.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/reconstruction/ReconstructiveMemory.ts#L51`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/reconstruction/ReconstructiveMemory.ts#L51)

<!-- END GENERATED -->
