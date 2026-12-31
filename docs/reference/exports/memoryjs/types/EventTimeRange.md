[MemoryJS Reference](../../index.md) / [types](index.md) / EventTimeRange

# EventTimeRange

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/event.ts:34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/event.ts#L34)

**Usage**

```ts
interface EventTimeRange
```

Inclusive time range filter. Either bound may be omitted for an open-ended range. Events are matched on `occurredAt` when present, falling back to `createdAt`.

## Import

```ts
import type { EventTimeRange } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface EventTimeRange
```

## Public Members

<a id="member-start"></a>
- `start?: EventTimeInput` — Inclusive lower bound.
<a id="member-end"></a>
- `end?: EventTimeInput` — Inclusive upper bound.

## See Also

[`EventQueryFilter`](EventQueryFilter.md) · [`EventRecord`](EventRecord.md) · [`EventTimeInput`](EventTimeInput.md) · [`RecordEventInput`](RecordEventInput.md) · [`WhoDidWhatEntry`](WhoDidWhatEntry.md) · [`WhoDidWhatFilter`](WhoDidWhatFilter.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/event.ts#L34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/event.ts#L34)

<!-- END GENERATED -->
