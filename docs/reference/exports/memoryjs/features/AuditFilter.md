[MemoryJS Reference](../../index.md) / [features](index.md) / AuditFilter

# AuditFilter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/AuditLog.ts:82`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/AuditLog.ts#L82)

**Usage**

```ts
interface AuditFilter
```

Filter options for querying audit entries.

## Import

```ts
import type { AuditFilter } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AuditFilter
```

## Public Members

<a id="member-operation"></a>
- `operation?: AuditOperation` — Filter by operation type
<a id="member-entityname"></a>
- `entityName?: string` — Filter by entity name
<a id="member-agentid"></a>
- `agentId?: string` — Filter by agent/user identifier
<a id="member-fromtime"></a>
- `fromTime?: string` — Filter to entries at or after this ISO 8601 timestamp
<a id="member-totime"></a>
- `toTime?: string` — Filter to entries at or before this ISO 8601 timestamp
<a id="member-text"></a>
- `text?: string` — Case-insensitive free-text substring matched against each entry's serialized JSON text (so it can match anything: entity names, agent ids, and before/after payload contents).
<a id="member-limit"></a>
- `limit?: number` — Maximum number of entries to return. When more entries match, the MOST RECENT `limit` matches are kept (chronological order within the returned slice is preserved). Non-finite or non-positive values are ignored (no cap).

## See Also

[`AuditEntry`](AuditEntry.md) · [`AuditLog`](AuditLog.md) · [`AuditOperation`](AuditOperation.md) · [`AuditStats`](AuditStats.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/AuditLog.ts#L82`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/AuditLog.ts#L82)

<!-- END GENERATED -->
