[MemoryJS Reference](../../index.md) / [features](index.md) / createObservableDataModelFromGraph

# createObservableDataModelFromGraph

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/ObservableDataModelAdapter.ts:226`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/ObservableDataModelAdapter.ts#L226)

**Usage**

```ts
createObservableDataModelFromGraph(storage, options)
```

Create an `ObservableDataModel`-compatible adapter that reads its state from a memoryjs `GraphStorage` via a caller-provided `GraphProjection`.

## Import

```ts
import { createObservableDataModelFromGraph } from '@danielsimonjr/memoryjs';
```

## Details

- The returned object satisfies the structural shape that JSON-UI's `<DataProvider store={...} />` expects in external-store mode.
- **Async factory.** The factory awaits `storage.loadGraph()` once to warm the storage cache, then returns a synchronous adapter. All subsequent reads come from `storage.cachedGraph` (a sync accessor) — the adapter does not block on I/O after construction.
- **Read-only at the React boundary.** `set()` and `delete()` throw `ReadOnlyMemoryGraphDataError` because durable state in the Neural Computer architecture is owned by memoryjs transactions, not by the React layer. Route React-originated writes away from DataProvider.
- **Orchestrator writes.** Pass `onWrite` and call `adapter.write(path, value)` from the intent handler. `write()` without `onWrite` throws the same read-only error.
- **Event-driven invalidation.** The adapter subscribes to the storage's `GraphEventEmitter` via `onAny` and invalidates its cached snapshot on every mutation event. Because `GraphEventEmitter.emit` is synchronous (a plain `for` loop over listeners), the adapter's subscribers fire synchronously with the mutating call, matching JSON-UI's external-store contract.
- **Transaction semantics.** `GovernanceManager.withTransaction` is NOT atomic at the storage level — each `tx.createEntity` / `tx.updateEntity` / `tx.deleteEntity` call inside the callback calls `storage.saveGraph` directly, updates the cache synchronously, and emits a `graph:saved` event. The adapter fires its React subscribers once per op, so a 5-op transaction causes 5 invalidations + 5 re-renders. React's own state batching collapses multiple synchronous setState calls in the same tick, so the actual render count is usually lower. If a transaction fails partway through, storage keeps the partial mutations (audit entries are marked `rolled_back` but storage is untouched); the adapter reflects the current storage state in either case. NC consumers that need atomic-at-storage-level rollback should explicitly call `governance.rollback(auditEntryId)` for each committed entry on error, which also routes through `saveGraph` and fires another adapter notification with the restored state.
- **Cleanup.** The adapter holds one event-emitter subscription for its lifetime. Call `dispose()` on the returned object to release it when the adapter is no longer needed (e.g., on app teardown).

### TypeScript signatures

```ts
function createObservableDataModelFromGraph(storage: GraphStorage, options: ObservableDataModelAdapterOptions): Promise<ObservableDataModelShape & { dispose(): void; }>
```

## Examples

**In[1]:=**
```ts
import { ManagerContext, createObservableDataModelFromGraph } from '@danielsimonjr/memoryjs';

const ctx = new ManagerContext('./memory.jsonl');

const adapter = await createObservableDataModelFromGraph(ctx.storage, {
  projection: (entities) => ({
    user: entities.find((e) => e.entityType === 'user') ?? null,
    messageCount: entities.filter((e) => e.entityType === 'message').length,
  }),
});

// In the React tree:
<DataProvider store={adapter}>{children}</DataProvider>
```
*Not executed during generation.*

## See Also

[`GraphProjection`](GraphProjection.md) · [`JSONValue`](JSONValue.md) · [`ObservableDataModelAdapterOptions`](ObservableDataModelAdapterOptions.md) · [`ObservableDataModelShape`](ObservableDataModelShape.md) · [`ReadOnlyMemoryGraphDataError`](ReadOnlyMemoryGraphDataError.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/ObservableDataModelAdapter.ts#L226`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/ObservableDataModelAdapter.ts#L226)

<!-- END GENERATED -->
