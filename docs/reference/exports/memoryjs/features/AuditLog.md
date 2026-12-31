[MemoryJS Reference](../../index.md) / [features](index.md) / AuditLog

# AuditLog

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/features/AuditLog.ts:189`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/AuditLog.ts#L189)

**Usage**

```ts
new AuditLog(filePath)
```

Manages the persistent audit log for knowledge graph operations.

## Import

```ts
import { AuditLog } from '@danielsimonjr/memoryjs';
```

## Details

- The audit log records every create, update, delete, merge, and archive operation, capturing before/after state so that operations can be reversed if needed.
- Entries are stored as JSONL (one JSON object per line) in a sidecar file next to the main storage file, created with mode `0600`. Each entry carries a monotonic `seq` and a `prevHash` SHA-256 chain over the previous line's exact text — see the module JSDoc for the honest trust boundary (tamper-evident within the file, not tamper-proof against a writer who rewrites the whole chain).

## TypeScript Signatures

```ts
class AuditLog
new AuditLog(filePath: string): AuditLog
```

## Public Members

<a id="member-malformedlinecount"></a>
- `malformedLineCount: number` — See {@link malformedLines}.
<a id="member-append"></a>
- `append(entry: Omit<AuditEntry, "id" | "timestamp" | "seq" | "prevHash">): Promise<AuditEntry>` — Append a new entry to the audit log.  Auto-generates a UUID `id` and ISO 8601 `timestamp`, plus the tamper-evidence fields: a monotonic `seq` and a `prevHash` SHA-256 hex digest of the previous line's exact serialized text ({@link AUDIT_GENESIS_HASH} for the first line of a fresh file). Appending to a pre-chaining (legacy) file anchors the new entry to the hash of the last existing line, so legacy content is covered by the chain from that point forward.  The file is written with mode `0600` (applies at creation).
<a id="member-query"></a>
- `query(filter: AuditFilter): Promise<AuditEntry[]>` — Query audit entries by filter criteria.  All filter fields are optional; providing multiple fields applies them as AND conditions. `text` performs a case-insensitive substring match over each entry's serialized JSON; `limit` caps the result to the most recent N matches (chronological order preserved).
<a id="member-gethistory"></a>
- `getHistory(entityName: string): Promise<AuditEntry[]>` — Get the full audit history for a specific entity.  Returns all entries for the entity, ordered chronologically (oldest first).
<a id="member-stats"></a>
- `stats(): Promise<AuditStats>` — Get summary statistics for the audit log.
<a id="member-verifychain"></a>
- `verifyChain(): Promise<ChainVerificationResult>` — Replay the file and verify `seq`/`prevHash` continuity.  Verification model: - Leading entries without `seq`/`prevHash` are **legacy** (written before   chaining existed) — counted in `legacyLines`, not verifiable. - From the first chained entry onward, each entry must have   `prevHash === sha256(previous line's exact text)` (or   {@link AUDIT_GENESIS_HASH} when it is the file's first line) and   `seq === previous seq + 1`. The first chained entry's `seq` must also   equal its 0-based line position, which detects deletion of earlier   legacy lines (a removed line shifts positions without changing hashes). - Malformed (unparseable) lines are REPORTED (`malformedLines` +   `firstMalformedIndex`), never silently skipped here. A malformed line   inside the chained region also breaks the chain at the next entry,   since its rewritten text no longer matches the recorded `prevHash`.  A fully-legacy file returns `{ valid: true, totalChecked: 0, legacyLines: N }` — treat `totalChecked === 0 && legacyLines > 0` as "legacy: nothing verifiable" rather than "verified clean".  Limits (see module JSDoc): tampering confined to the **last** line, or a full rewrite of the chain from genesis, is self-consistent and cannot be detected from the file alone — external anchoring is required for that.
<a id="member-loadall"></a>
- `loadAll(): Promise<AuditEntry[]>` — Load all entries from the JSONL file.  Returns an empty array if the file does not exist.  Malformed lines are skipped for backward compatibility, but counted — see {@link malformedLineCount} and {@link verifyChain}.

## Examples

**In[1]:=**
```ts
const auditLog = new AuditLog('/data/memory-audit.jsonl');

// Record a create
const entry = await auditLog.append({
  operation: 'create',
  entityName: 'Alice',
  agentId: 'agent-1',
  after: { name: 'Alice', entityType: 'person', observations: [] },
  status: 'committed',
});

// Verify the chain
const check = await auditLog.verifyChain();
if (!check.valid) alertOps(`audit chain broken at line ${check.brokenAt}`);
```
*Not executed during generation.*

## See Also

[`AuditEntry`](AuditEntry.md) · [`AuditFilter`](AuditFilter.md) · [`AuditOperation`](AuditOperation.md) · [`AuditStats`](AuditStats.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/AuditLog.ts#L189`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/AuditLog.ts#L189)

<!-- END GENERATED -->
