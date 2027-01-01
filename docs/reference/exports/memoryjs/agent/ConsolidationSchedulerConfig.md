[MemoryJS Reference](../../index.md) / [agent](index.md) / ConsolidationSchedulerConfig

# ConsolidationSchedulerConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ConsolidationScheduler.ts:30`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ConsolidationScheduler.ts#L30)

**Usage**

```ts
interface ConsolidationSchedulerConfig
```

Configuration for ConsolidationScheduler.

## Import

```ts
import type { ConsolidationSchedulerConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ConsolidationSchedulerConfig
```

## Public Members

<a id="member-consolidationintervalms"></a>
- `consolidationIntervalMs?: number` — Interval between consolidation runs in milliseconds (default: 3 600 000 = 1 hour)
<a id="member-automergeduplicates"></a>
- `autoMergeDuplicates?: boolean` — Enable duplicate detection and merge after each consolidation (default: false)
<a id="member-duplicatethreshold"></a>
- `duplicateThreshold?: number` — Similarity threshold for duplicate detection (default: 0.9). Only used when autoMergeDuplicates is true.
<a id="member-onconsolidationcomplete"></a>
- `onConsolidationComplete?: ((result: ConsolidationCycleResult) => void)` — Callback when a consolidation cycle completes successfully
<a id="member-onerror"></a>
- `onError?: ((error: Error) => void)` — Callback when an error occurs during a cycle

## See Also

[`ConsolidationCycleResult`](ConsolidationCycleResult.md) · [`ConsolidationScheduler`](ConsolidationScheduler.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ConsolidationScheduler.ts#L30`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ConsolidationScheduler.ts#L30)

<!-- END GENERATED -->
