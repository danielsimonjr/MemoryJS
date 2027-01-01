[MemoryJS Reference](../../index.md) / [core](index.md) / ObservationStore

# ObservationStore

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/ObservationStore.ts:53`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/ObservationStore.ts#L53)

**Usage**

```ts
new ObservationStore()
```

Content-addressable string store with reference counting.

## Import

```ts
import { ObservationStore } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class ObservationStore
new ObservationStore(): ObservationStore
```

## Public Members

<a id="member-static-hash"></a>
- `static hash(content: string): string` — Hash a string. Public so callers can pre-compute hashes (e.g. for existence checks before deciding to insert).
<a id="member-intern"></a>
- `intern(content: string): string` — Intern a content string. Returns the content's SHA-256 hash. If the content is already in the store, only the reference count is incremented.
<a id="member-get"></a>
- `get(hash: string): string | undefined` — Look up the content for a hash. Returns `undefined` if the hash is not in the store (either never interned or fully released).
<a id="member-release"></a>
- `release(hash: string): 'removed' | 'decremented' | 'unknown'` — Decrement the reference count for a hash. Returns: - `'removed'` — the refCount hit zero and the entry was deleted - `'decremented'` — the entry still has references after the call - `'unknown'` — no such hash in the store The tri-state lets callers distinguish "successful decrement" from "no-op unknown hash" — a use case the previous boolean return conflated.
<a id="member-refcount"></a>
- `refCount(hash: string): number` — Reference count for a hash, or 0 if unknown.
<a id="member-size"></a>
- `size(): number` — Total number of unique strings currently held.
<a id="member-stats"></a>
- `stats(): ObservationStoreStats` — Statistics suitable for diagnostics. Cheap — single pass over the map.
<a id="member-clear"></a>
- `clear(): void` — Drop every entry. Use during teardown / test setup.
<a id="member-internall"></a>
- `internAll(contents: readonly string[]): string[]` — Bulk-intern an array of strings, returning a parallel array of hashes. Convenience wrapper for entity-create paths.
<a id="member-getall"></a>
- `getAll(hashes: readonly string[]): Array<string | undefined>` — Bulk-resolve an array of hashes back to content. Returns the original array index alignment; missing hashes appear as `undefined` (caller decides how to handle).
<a id="member-internentityobservations"></a>
- `internEntityObservations(entity: { observations: readonly string[]; }): string[]` — Helper that interns every observation on an entity-shape input and returns a parallel hash array. Convenience wrapper used by the opt-in dedup path — `EntityManager` callers who want the memory savings can run an entity's observations through this before persisting (the Entity shape is unchanged on disk; the store's job is purely to detect cross-entity duplicates and report savings).
<a id="member-releaseentityobservations"></a>
- `releaseEntityObservations(hashes: readonly string[]): number` — Symmetric helper: release every hash in a parallel array. Useful when an entity is deleted and the caller wants to free its observation references in the store. Returns the count actually removed (entries whose refCount hit zero).

## Examples

**In[1]:=**
```ts
const store = new ObservationStore();
const h1 = store.intern('Created on 2025-01-15');
const h2 = store.intern('Created on 2025-01-15'); // same hash, refCount=2
store.get(h1) === 'Created on 2025-01-15';        // true
store.release(h1); // refCount -> 1
store.release(h2); // refCount -> 0, entry deleted
```
*Not executed during generation.*

## See Also

[`ObservationStoreStats`](ObservationStoreStats.md) · [`BatchTransaction`](BatchTransaction.md) · [`canTransition`](canTransition.md) · [`createStorage`](createStorage.md) · [`createStorageFromPath`](createStorageFromPath.md) · [`DEFAULT_ENTITY_STATUS`](DEFAULT_ENTITY_STATUS.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/ObservationStore.ts#L53`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/ObservationStore.ts#L53)

<!-- END GENERATED -->
