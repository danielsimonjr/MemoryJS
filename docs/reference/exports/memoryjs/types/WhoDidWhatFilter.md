[MemoryJS Reference](../../index.md) / [types](index.md) / WhoDidWhatFilter

# WhoDidWhatFilter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/event.ts:116`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/event.ts#L116)

**Usage**

```ts
interface WhoDidWhatFilter
```

Filter for `EventManager.whoDidWhat()`. All criteria are ANDed.

## Import

```ts
import type { WhoDidWhatFilter } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface WhoDidWhatFilter
```

## Public Members

<a id="member-target"></a>
- `target?: string` — Only events directed at this target.
<a id="member-context"></a>
- `context?: string` — Only events that occurred in this context.
<a id="member-timerange"></a>
- `timeRange?: EventTimeRange` — Only events whose time (`occurredAt` ?? `createdAt`) is in range.
<a id="member-limit"></a>
- `limit?: number` — Maximum number of entries returned (applied after chronological sort).

## See Also

[`EventQueryFilter`](EventQueryFilter.md) · [`EventRecord`](EventRecord.md) · [`EventTimeInput`](EventTimeInput.md) · [`EventTimeRange`](EventTimeRange.md) · [`RecordEventInput`](RecordEventInput.md) · [`WhoDidWhatEntry`](WhoDidWhatEntry.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/event.ts#L116`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/event.ts#L116)

<!-- END GENERATED -->
