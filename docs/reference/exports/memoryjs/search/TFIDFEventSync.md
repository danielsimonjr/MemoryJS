[MemoryJS Reference](../../index.md) / [search](index.md) / TFIDFEventSync

# TFIDFEventSync

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/TFIDFEventSync.ts:67`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/TFIDFEventSync.ts#L67)

**Usage**

```ts
new TFIDFEventSync(indexManager, eventEmitter, storage, options)
```

Phase 10 Sprint 3: Synchronizes TF-IDF index with graph changes via events.

## Import

```ts
import { TFIDFEventSync } from '@danielsimonjr/memoryjs';
```

## Details

- Listens to graph events and triggers incremental index updates automatically. More efficient than rebuilding the entire index on every change.

## TypeScript Signatures

```ts
class TFIDFEventSync
new TFIDFEventSync(indexManager: TFIDFIndexManager, eventEmitter: GraphEventEmitter, storage: IGraphStorage, options?: { coalesceMs?: number; rebuildDebounceMs?: number; }): TFIDFEventSync
```

## Public Members

<a id="member-enable"></a>
- `enable(): void` — Enable automatic index synchronization.  Subscribes to entity:created, entity:updated, and entity:deleted events.
<a id="member-disable"></a>
- `disable(): void` — Disable automatic index synchronization.  Unsubscribes from all events. Any pending coalesced operations are applied synchronously before returning so the index is not left in a stale state.
<a id="member-isenabled"></a>
- `isEnabled(): boolean` — Check if synchronization is enabled.
<a id="member-flushnow"></a>
- `flushNow(): void` — Drain all pending coalesced operations into the underlying index manager. Idempotent. Safe to call from tests, from `disable()`, and on demand.
<a id="member-rebuildnow"></a>
- `rebuildNow(): Promise<void>` — Force any scheduled graph:saved rebuild to run now and resolve when it completes. Resolves immediately when nothing is scheduled or in flight. Useful for tests and shutdown paths.

## Examples

**In[1]:=**
```ts
const storage = new GraphStorage('/data/memory.jsonl');
const indexManager = new TFIDFIndexManager('/data');

// Load or build index
await indexManager.loadIndex();

// Enable automatic sync
const sync = new TFIDFEventSync(indexManager, storage.events, storage);
sync.enable();

// Now entities added to storage will automatically update the index
await storage.appendEntity({ name: 'New', entityType: 'test', observations: [] });

// Disable when done
sync.disable();
```
*Not executed during generation.*

## See Also

[`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md) · [`BloomPreScreenerOptions`](BloomPreScreenerOptions.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/TFIDFEventSync.ts#L67`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/TFIDFEventSync.ts#L67)

<!-- END GENERATED -->
