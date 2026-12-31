[MemoryJS Reference](../../index.md) / [agent](index.md) / FailureManager

# FailureManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/FailureManager.ts:124`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/FailureManager.ts#L124)

**Usage**

```ts
new FailureManager(storage, entityManager, config)
```

Manages structured failure-memory records.

## Import

```ts
import { FailureManager } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class FailureManager
new FailureManager(storage: IGraphStorage, entityManager: EntityManager, config?: FailureManagerConfig): FailureManager
```

## Public Members

<a id="member-record"></a>
- `record(input: FailureInput, options?: FailureEntityOptions): Promise<FailureRecord>` — Record a new failure. Validates non-empty strings on required fields and wraps persistence errors with the failure id so a lost record is attributable on Windows/Dropbox EPERM races (see CLAUDE.md > Gotchas > Windows atomic writes).
<a id="member-recordmany"></a>
- `recordMany(items: ReadonlyArray<{ input: FailureInput; options?: FailureEntityOptions; }>): Promise<Array<FailureRecord | undefined>>` — Record several failures in one durable write.  Each record is validated and built exactly as `record` builds it; only the persistence step differs, so N lessons cost one append and one fsync rather than N. A round that diagnoses many failed tasks is the caller that benefits: every failure used to be its own append, which is the expensive operation on Windows.
<a id="member-lookupfortask"></a>
- `lookupForTask(taskContext: string, options?: LookupOptions): Promise<FailureRecord[]>` — Look up failures relevant to a task description. Substring-match MVP — scans `applicability_hint` (3× weight), `context` (2×), and `attempted` (1×) for any whitespace-separated query token.  **Known MVP cliffs** (acceptable for v1, integrate `SearchManager.semanticSearch` when `MEMORY_EMBEDDING_PROVIDER !== 'none'`): - Single-character tokens are dropped — querying for a 1-letter   identifier (e.g., `"C"` for the language) silently returns `[]`. - No stemming or synonym expansion — `"hashing"` does not match   a record about `"hash"`.  Returns at most `options.limit` records (or `defaultLookupLimit`), sorted by descending score.
<a id="member-lookupbycomponent"></a>
- `lookupByComponent(id: string, options?: LookupOptions): Promise<FailureRecord[]>` — Failures whose `blamedComponent.id` equals `id`. Records that omit the field are absent. `options.status` matches `lookupForTask` (default `'open'`, or `'resolved'`, or `'all'`). `options.limit` caps the result. Omit it and the method returns every match. It does not use `defaultLookupLimit`. Match is on the id string only. Kind is ignored. Order is the order `loadAllFailureRecords` already returns.
<a id="member-markresolved"></a>
- `markResolved(id: string, reason?: string): Promise<MarkResolvedResult>` — Mark a failure as resolved. Returns a discriminated `MarkResolvedResult` so callers can distinguish: - `'resolved'`           — transitioned from open to resolved - `'already-resolved'`   — was already resolved (idempotent) - `'not-found'`          — unknown id / non-failure entity - `'vanished-mid-update'`— entity disappeared between read and                            write (concurrent delete / governance                            rollback / segment-mode flush) - `'conflict'`           — another writer mutated the entity                            between our read and our write (OCC                            via `EntityManager.updateEntity`'s                            `expectedVersion`). Caller should                            re-read and retry if their reason is                            still relevant.
<a id="member-getall"></a>
- `getAll(options?: GetAllOptions): Promise<FailureRecord[]>` — Get all failures, optionally filtered.

## Examples

**In[1]:=**
```ts
const fm = ctx.failureManager;

// Record a failure
await fm.record({
  context: 'Building auth module',
  attempted: 'bcrypt.hash with default salt rounds',
  failure_mode: 'Login attempts timed out under load',
  root_cause: 'Default 10 salt rounds exceeded request budget',
  alternative_taken: 'Reduced to 8 rounds + queued hashing',
  applicability_hint: 'Setting up password hashing for auth flows',
});

// Pre-task lookup before similar work
const lessons = await fm.lookupForTask('password hashing in auth');
for (const lesson of lessons) {
  console.log(`Previously: ${lesson.failure_mode} → ${lesson.alternative_taken}`);
}

// Mark resolved when the root cause is fixed
await fm.markResolved(failure.id, 'upgraded to argon2id');
```
*Not executed during generation.*

## See Also

[`FailureEntityOptions`](FailureEntityOptions.md) · [`FailureGetAllOptions`](FailureGetAllOptions.md) · [`FailureInput`](FailureInput.md) · [`FailureLookupOptions`](FailureLookupOptions.md) · [`FailureManagerConfig`](FailureManagerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/FailureManager.ts#L124`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/FailureManager.ts#L124)

<!-- END GENERATED -->
