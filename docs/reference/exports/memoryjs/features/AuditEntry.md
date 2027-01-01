[MemoryJS Reference](../../index.md) / [features](index.md) / AuditEntry

# AuditEntry

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/AuditLog.ts:45`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/AuditLog.ts#L45)

**Usage**

```ts
interface AuditEntry
```

A single audit log entry capturing before/after state of an operation.

## Import

```ts
import type { AuditEntry } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AuditEntry
```

## Public Members

<a id="member-id"></a>
- `id: string` — Unique identifier for this audit entry
<a id="member-timestamp"></a>
- `timestamp: string` — ISO 8601 timestamp when the operation occurred
<a id="member-operation"></a>
- `operation: AuditOperation` — Type of operation performed
<a id="member-entityname"></a>
- `entityName: string` — Name of the entity this operation affected
<a id="member-agentid"></a>
- `agentId?: string` — Optional agent/user identifier who performed the operation
<a id="member-before"></a>
- `before?: object` — State of the entity before the operation (undefined for creates)
<a id="member-after"></a>
- `after?: object` — State of the entity after the operation (undefined for deletes)
<a id="member-status"></a>
- `status: "committed" | "rolled_back"` — Whether the operation was ultimately committed or rolled back
<a id="member-metadata"></a>
- `metadata?: Record<string, unknown>` — Extra attributes. `applyGuardedEdit` sets `{ failureId }`.
<a id="member-seq"></a>
- `seq?: number` — Monotonic sequence number within this log file (0-based line position). Optional on read — entries written before hash chaining existed lack it (legacy entries still load).
<a id="member-prevhash"></a>
- `prevHash?: string` — SHA-256 hex digest of the previous line's exact serialized text (the JSON string as written, without the trailing newline). AUDIT_GENESIS_HASH for the first entry of a fresh file. Optional on read for legacy entries.

## See Also

[`AuditFilter`](AuditFilter.md) · [`AuditLog`](AuditLog.md) · [`AuditOperation`](AuditOperation.md) · [`AuditStats`](AuditStats.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/AuditLog.ts#L45`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/AuditLog.ts#L45)

<!-- END GENERATED -->
