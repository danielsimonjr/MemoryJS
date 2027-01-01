[MemoryJS Reference](../../index.md) / [agent](index.md) / ConsolidationCycleResult

# ConsolidationCycleResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ConsolidationScheduler.ts:49`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ConsolidationScheduler.ts#L49)

**Usage**

```ts
interface ConsolidationCycleResult
```

Result of a single consolidation cycle.

## Import

```ts
import type { ConsolidationCycleResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ConsolidationCycleResult
```

## Public Members

<a id="member-consolidation"></a>
- `consolidation: ConsolidationResult` — Result from ConsolidationPipeline.triggerManualConsolidation()
<a id="member-duplicatesmerged"></a>
- `duplicatesMerged?: number` — Number of duplicate pairs merged (only when autoMergeDuplicates enabled)
<a id="member-ranat"></a>
- `ranAt: string` — ISO 8601 timestamp when the cycle ran

## See Also

[`ConsolidationScheduler`](ConsolidationScheduler.md) · [`ConsolidationSchedulerConfig`](ConsolidationSchedulerConfig.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ConsolidationScheduler.ts#L49`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ConsolidationScheduler.ts#L49)

<!-- END GENERATED -->
