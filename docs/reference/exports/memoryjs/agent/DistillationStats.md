[MemoryJS Reference](../../index.md) / [agent](index.md) / DistillationStats

# DistillationStats

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/DistillationPipeline.ts:24`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DistillationPipeline.ts#L24)

**Usage**

```ts
interface DistillationStats
```

Statistics from a distillation run.

## Import

```ts
import type { DistillationStats } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface DistillationStats
```

## Public Members

<a id="member-inputcount"></a>
- `inputCount: number` — Number of memories supplied to distill()
<a id="member-outputcount"></a>
- `outputCount: number` — Number of memories in the output
<a id="member-removedbypolicy"></a>
- `removedByPolicy: Record<string, number>` — Per-policy removal counts (keyed by policy index or name)
<a id="member-totalremoved"></a>
- `totalRemoved: number` — Total memories removed across all policies

## See Also

[`DistillationPipeline`](DistillationPipeline.md) · [`DistillationResult`](DistillationResult.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DistillationPipeline.ts#L24`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DistillationPipeline.ts#L24)

<!-- END GENERATED -->
