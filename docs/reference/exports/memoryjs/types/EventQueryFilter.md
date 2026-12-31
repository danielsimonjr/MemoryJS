[MemoryJS Reference](../../index.md) / [types](index.md) / EventQueryFilter

# EventQueryFilter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/event.ts:100`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/event.ts#L100)

**Usage**

```ts
interface EventQueryFilter
```

Filter for `EventManager.queryEvents()`. All criteria are ANDed.

## Import

```ts
import type { EventQueryFilter } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface EventQueryFilter
```

## Public Members

<a id="member-actor"></a>
- `actor?: string` — Only events performed by this actor.
<a id="member-target"></a>
- `target?: string` — Only events directed at this target.
<a id="member-action"></a>
- `action?: string` — Only events with exactly this action verb.
<a id="member-flowkey"></a>
- `flowKey?: string` — Only events in this flow (case-insensitive).
<a id="member-timerange"></a>
- `timeRange?: EventTimeRange` — Only events whose time (`occurredAt` ?? `createdAt`) is in range.
<a id="member-limit"></a>
- `limit?: number` — Maximum number of events returned (applied after chronological sort).

## See Also

[`EventRecord`](EventRecord.md) · [`EventTimeInput`](EventTimeInput.md) · [`EventTimeRange`](EventTimeRange.md) · [`RecordEventInput`](RecordEventInput.md) · [`WhoDidWhatEntry`](WhoDidWhatEntry.md) · [`WhoDidWhatFilter`](WhoDidWhatFilter.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/event.ts#L100`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/event.ts#L100)

<!-- END GENERATED -->
