[MemoryJS Reference](../../index.md) / [agent](index.md) / SQLiteBackendOptions

# SQLiteBackendOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/SQLiteBackend.ts:47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SQLiteBackend.ts#L47)

**Usage**

```ts
interface SQLiteBackendOptions
```

Options for `SQLiteBackend`.

## Import

```ts
import type { SQLiteBackendOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SQLiteBackendOptions
```

## Public Members

<a id="member-deduponadd"></a>
- `dedupOnAdd?: boolean` — When true (default), `add()` runs the dedup chain via `MemoryEngine.addTurn`. When false, writes bypass dedup.
<a id="member-preservecallerids"></a>
- `preserveCallerIds?: boolean` — When true, preserve caller's `turn.id` by renaming the engine-generated entity name post-creation. Default false (lossy translation: caller IDs are silently overridden).
<a id="member-renameentity"></a>
- `renameEntity?: ((oldName: string, newName: string) => Promise<unknown>)` — Optional rename hook used by `preserveCallerIds=true`. Pass `(a, b) => ctx.entityManager.renameEntity(a, b)` to enable it. Without it, `preserveCallerIds=true` throws on the first id mismatch. Additive; omitting it keeps the previous behaviour.

## See Also

[`SQLiteBackend`](SQLiteBackend.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/SQLiteBackend.ts#L47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SQLiteBackend.ts#L47)

<!-- END GENERATED -->
