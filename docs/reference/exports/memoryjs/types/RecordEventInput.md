[MemoryJS Reference](../../index.md) / [types](index.md) / RecordEventInput

# RecordEventInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/event.ts:42`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/event.ts#L42)

**Usage**

```ts
interface RecordEventInput
```

Input to `EventManager.recordEvent()`.

## Import

```ts
import type { RecordEventInput } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RecordEventInput
```

## Public Members

<a id="member-action"></a>
- `action: string` — The verb — what happened (e.g. `"deployed"`, `"approved"`). Required.
<a id="member-actor"></a>
- `actor: string` — Entity name of who performed the action. Required.
<a id="member-target"></a>
- `target?: string` — Entity name of what/who the action was directed at.
<a id="member-context"></a>
- `context?: string` — Entity name of the context/location the event occurred in.
<a id="member-participants"></a>
- `participants?: string[]` — Additional participant entity names beyond actor/target.
<a id="member-occurredat"></a>
- `occurredAt?: EventTimeInput` — When the event occurred (ISO 8601 string or Date).
<a id="member-flowkey"></a>
- `flowKey?: string` — Flow key grouping related events (stored as a `flow:<key>` tag). Case-insensitive — tag normalization lowercases stored keys.
<a id="member-detail"></a>
- `detail?: string | string[]` — Free-text detail line(s) stored as additional observations.
<a id="member-importance"></a>
- `importance?: number` — Importance score in [0, 10] on the event entity.

## See Also

[`EventQueryFilter`](EventQueryFilter.md) · [`EventRecord`](EventRecord.md) · [`EventTimeInput`](EventTimeInput.md) · [`EventTimeRange`](EventTimeRange.md) · [`WhoDidWhatEntry`](WhoDidWhatEntry.md) · [`WhoDidWhatFilter`](WhoDidWhatFilter.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/event.ts#L42`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/event.ts#L42)

<!-- END GENERATED -->
