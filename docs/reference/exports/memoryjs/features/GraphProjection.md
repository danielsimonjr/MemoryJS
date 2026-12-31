[MemoryJS Reference](../../index.md) / [features](index.md) / GraphProjection

# GraphProjection

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/features/ObservableDataModelAdapter.ts:100`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/ObservableDataModelAdapter.ts#L100)

**Usage**

```ts
type GraphProjection
```

A projection function that maps a memoryjs graph state (entities + relations) into a flat `Record<string, JSONValue>` view consumable by JSON-UI's `DataProvider`.

## Import

```ts
import type { GraphProjection } from '@danielsimonjr/memoryjs';
```

## Details

- The projection is application-specific — memoryjs stores entities and relations; what paths the UI needs are decided by the consumer. For example, NC's simplest projection might be
- ```typescript (entities) => ({   user: entities.find(e => e.entityType === "user") ?? null,   messageCount: entities.filter(e => e.entityType === "message").length, }) ```
- Projections MUST return only `JSONValue`-compatible values — `Date`, `Map`, class instances, functions, etc. will break `DataProvider`'s `useSyncExternalStore` binding because React uses `Object.is` tearing protection and any accidental non-plain-object inside the snapshot will produce spurious re-renders or silent corruption.
- The projection is called at most once per mutation event — the adapter caches the result and invalidates only when the graph changes. It is NOT called on every `get()` or `snapshot()` call.

## TypeScript Signatures

```ts
type GraphProjection = (
  entities: ReadonlyArray<Entity>,
  relations: ReadonlyArray<Relation>,
) => Record<string, JSONValue>;
```

## See Also

[`createObservableDataModelFromGraph`](createObservableDataModelFromGraph.md) · [`JSONValue`](JSONValue.md) · [`ObservableDataModelAdapterOptions`](ObservableDataModelAdapterOptions.md) · [`ObservableDataModelShape`](ObservableDataModelShape.md) · [`ReadOnlyMemoryGraphDataError`](ReadOnlyMemoryGraphDataError.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/ObservableDataModelAdapter.ts#L100`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/ObservableDataModelAdapter.ts#L100)

<!-- END GENERATED -->
