[MemoryJS Reference](../../index.md) / [features](index.md) / AuditStats

# AuditStats

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/AuditLog.ts:111`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/AuditLog.ts#L111)

**Usage**

```ts
interface AuditStats
```

Summary statistics for the audit log.

## Import

```ts
import type { AuditStats } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AuditStats
```

## Public Members

<a id="member-totalentries"></a>
- `totalEntries: number` — Total number of entries in the log
<a id="member-byoperation"></a>
- `byOperation: Record<AuditOperation, number>` — Count of entries broken down by operation type
<a id="member-oldestentry"></a>
- `oldestEntry: string | null` — Timestamp of the oldest entry, or null if log is empty
<a id="member-newestentry"></a>
- `newestEntry: string | null` — Timestamp of the newest entry, or null if log is empty

## See Also

[`AuditEntry`](AuditEntry.md) · [`AuditFilter`](AuditFilter.md) · [`AuditLog`](AuditLog.md) · [`AuditOperation`](AuditOperation.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/AuditLog.ts#L111`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/AuditLog.ts#L111)

<!-- END GENERATED -->
