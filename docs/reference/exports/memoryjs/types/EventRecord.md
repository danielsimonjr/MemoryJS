[MemoryJS Reference](../../index.md) / [types](index.md) / EventRecord

# EventRecord

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/event.ts:70`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/event.ts#L70)

**Usage**

```ts
interface EventRecord
```

Decoded view of a reified event — the hub entity plus its role-typed relation endpoints joined into one record.

## Import

```ts
import type { EventRecord } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface EventRecord
```

## Public Members

<a id="member-name"></a>
- `name: string` — Auto-generated event entity name: `event-<action>-<shortId>`.
<a id="member-action"></a>
- `action: string` — The action verb (from the `[action]:` observation line).
<a id="member-actor"></a>
- `actor?: string` — Actor entity name (via the incoming `actor_of` relation). Always set for events written by `recordEvent`; may be undefined for a decoded event whose actor entity/relation was later deleted.
<a id="member-target"></a>
- `target?: string` — Target entity name (via the outgoing `targeted` relation).
<a id="member-context"></a>
- `context?: string` — Context entity name (via the outgoing `occurred_in` relation).
<a id="member-participants"></a>
- `participants: string[]` — Participant entity names (via incoming `participant_in` relations).
<a id="member-occurredat"></a>
- `occurredAt?: string` — ISO 8601 occurrence time (from the `[occurred-at]:` line).
<a id="member-flowkey"></a>
- `flowKey?: string` — Flow key (from the `flow:<key>` tag), lowercased.
<a id="member-detail"></a>
- `detail: string[]` — Free-text detail observation lines.
<a id="member-importance"></a>
- `importance?: number` — Importance score on the event entity.
<a id="member-createdat"></a>
- `createdAt?: string` — ISO 8601 creation timestamp of the event entity.

## See Also

[`EventQueryFilter`](EventQueryFilter.md) · [`EventTimeInput`](EventTimeInput.md) · [`EventTimeRange`](EventTimeRange.md) · [`RecordEventInput`](RecordEventInput.md) · [`WhoDidWhatEntry`](WhoDidWhatEntry.md) · [`WhoDidWhatFilter`](WhoDidWhatFilter.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/event.ts#L70`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/event.ts#L70)

<!-- END GENERATED -->
