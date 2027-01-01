[MemoryJS Reference](../../index.md) / [search](index.md) / MaterializedViewsManager

# MaterializedViewsManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/MaterializedViews.ts:84`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/MaterializedViews.ts#L84)

**Usage**

```ts
new MaterializedViewsManager(storage, events)
```

Manages a small number of named materialised views over the graph.

## Import

```ts
import { MaterializedViewsManager } from '@danielsimonjr/memoryjs';
```

## Details

- Views are registered up-front via `register()`. After that, every `query(name)` returns the cached member list — fast O(view size). Any graph-mutation event that COULD change membership marks every view as dirty; the next `query()` recomputes against the live graph.
- The manager subscribes to `GraphEventEmitter` lazily (on first `register()`) and unsubscribes via `dispose()`. Multiple views share a single subscription.

### TypeScript signatures

```ts
class MaterializedViewsManager
new MaterializedViewsManager(storage: GraphStorage, events: GraphEventEmitter): MaterializedViewsManager
```

## Public Members

<a id="member-register"></a>
- `register(def: ViewDefinition): void` — Register (or replace) a view definition. The view is computed lazily — the next `query(name)` call materialises members against the current graph.
<a id="member-unregister"></a>
- `unregister(name: string): void` — Drop a view.
<a id="member-dispose"></a>
- `dispose(): void` — Drop every view and detach event listeners.
<a id="member-list"></a>
- `list(): ViewDefinition[]` — Read-only iterator over registered view definitions.
<a id="member-query"></a>
- `query(name: string): Promise<ViewSnapshot>` — Look up a view's members. If the view is dirty (just registered, or a graph mutation invalidated it), recomputes against the current graph and caches the result. Throws if `name` was never registered.
<a id="member-invalidateall"></a>
- `invalidateAll(): void` — Force every view to be marked dirty. Useful in tests that rebuild the graph and want a fresh recomputation on the next query.
<a id="member-snapshot"></a>
- `snapshot(): Array<{ name: string; size: number; dirty: boolean; computedAt: number; }>` — Snapshot of internal state for diagnostics.

## See Also

[`ViewDefinition`](ViewDefinition.md) · [`ViewSnapshot`](ViewSnapshot.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/MaterializedViews.ts#L84`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/MaterializedViews.ts#L84)

<!-- END GENERATED -->
