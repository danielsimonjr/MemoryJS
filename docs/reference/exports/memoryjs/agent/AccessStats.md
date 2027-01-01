[MemoryJS Reference](../../index.md) / [agent](index.md) / AccessStats

# AccessStats

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/AccessTracker.ts:41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/AccessTracker.ts#L41)

**Usage**

```ts
interface AccessStats
```

Statistics about an entity's access patterns.

## Import

```ts
import type { AccessStats } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AccessStats
```

## Public Members

<a id="member-totalaccesses"></a>
- `totalAccesses: number` — Total number of accesses
<a id="member-lastaccessedat"></a>
- `lastAccessedAt: string` — ISO 8601 timestamp of last access
<a id="member-accesspattern"></a>
- `accessPattern: AccessPattern` — Classified access pattern
<a id="member-averageaccessinterval"></a>
- `averageAccessInterval: number` — Average interval between accesses in milliseconds
<a id="member-accessesbysession"></a>
- `accessesBySession: Record<string, number>` — Access counts by session

## See Also

[`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccountantState`](AccountantState.md) · [`Action`](Action.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/AccessTracker.ts#L41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/AccessTracker.ts#L41)

<!-- END GENERATED -->
