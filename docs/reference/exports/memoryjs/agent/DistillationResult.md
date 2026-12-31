[MemoryJS Reference](../../index.md) / [agent](index.md) / DistillationResult

# DistillationResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/DistillationPipeline.ts:40`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DistillationPipeline.ts#L40)

**Usage**

```ts
interface DistillationResult
```

Result of a distillation pipeline run.

## Import

```ts
import type { DistillationResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface DistillationResult
```

## Public Members

<a id="member-kept"></a>
- `kept: DistilledMemory[]` — Memories that survived all policies (only kept: true items)
<a id="member-stats"></a>
- `stats: DistillationStats` — Statistics about what was removed

## See Also

[`DistillationPipeline`](DistillationPipeline.md) · [`DistillationStats`](DistillationStats.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DistillationPipeline.ts#L40`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DistillationPipeline.ts#L40)

<!-- END GENERATED -->
