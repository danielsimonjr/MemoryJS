[MemoryJS Reference](../../index.md) / [agent](index.md) / AccessTrackerConfig

# AccessTrackerConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/AccessTracker.ts:57`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/AccessTracker.ts#L57)

**Usage**

```ts
interface AccessTrackerConfig
```

Configuration options for AccessTracker.

## Import

```ts
import type { AccessTrackerConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AccessTrackerConfig
```

## Public Members

<a id="member-historybuffersize"></a>
- `historyBufferSize?: number` — Maximum recent accesses to track per entity (default: 100)
<a id="member-recencyhalflifehours"></a>
- `recencyHalfLifeHours?: number` — Half-life in hours for recency scoring (default: 24)
<a id="member-frequentthreshold"></a>
- `frequentThreshold?: number` — Threshold for 'frequent' pattern (accesses per day, default: 10)
<a id="member-occasionalthreshold"></a>
- `occasionalThreshold?: number` — Threshold for 'occasional' pattern (accesses per day, default: 1)

## See Also

[`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccountantState`](AccountantState.md) · [`Action`](Action.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/AccessTracker.ts#L57`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/AccessTracker.ts#L57)

<!-- END GENERATED -->
