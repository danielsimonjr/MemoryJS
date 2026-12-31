[MemoryJS Reference](../../index.md) / [agent](index.md) / TaskSubset

# TaskSubset

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/SplitStrategies.ts:24`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/SplitStrategies.ts#L24)

**Usage**

```ts
interface TaskSubset
```

One subset of a partition.

## Import

```ts
import type { TaskSubset } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface TaskSubset
```

## Public Members

<a id="member-label"></a>
- `label: string` — Subset label (unique within a partition).
<a id="member-taskids"></a>
- `taskIds: string[]` — Task identifiers in input order.
<a id="member-rationale"></a>
- `rationale: string` — Human-readable reason the tasks were grouped.
<a id="member-strategy"></a>
- `strategy?: string` — Concrete strategy that produced the subset (set by split).

## See Also

[`isPartition`](isPartition.md) · [`split`](split.md) · [`SplitContext`](SplitContext.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/SplitStrategies.ts#L24`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/SplitStrategies.ts#L24)

<!-- END GENERATED -->
