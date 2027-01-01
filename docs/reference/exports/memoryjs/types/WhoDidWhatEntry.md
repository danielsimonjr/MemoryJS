[MemoryJS Reference](../../index.md) / [types](index.md) / WhoDidWhatEntry

# WhoDidWhatEntry

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/event.ts:128`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/event.ts#L128)

**Usage**

```ts
interface WhoDidWhatEntry
```

One row of the `whoDidWhat()` convenience join.

## Import

```ts
import type { WhoDidWhatEntry } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface WhoDidWhatEntry
```

## Public Members

<a id="member-actor"></a>
- `actor: string` — Who performed the action.
<a id="member-action"></a>
- `action: string` — What they did.
<a id="member-event"></a>
- `event: EventRecord` — The full decoded event record.
<a id="member-occurredat"></a>
- `occurredAt?: string` — When it occurred (ISO 8601), when known.

## See Also

[`EventQueryFilter`](EventQueryFilter.md) · [`EventRecord`](EventRecord.md) · [`EventTimeInput`](EventTimeInput.md) · [`EventTimeRange`](EventTimeRange.md) · [`RecordEventInput`](RecordEventInput.md) · [`WhoDidWhatFilter`](WhoDidWhatFilter.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/event.ts#L128`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/event.ts#L128)

<!-- END GENERATED -->
