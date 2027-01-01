[MemoryJS Reference](../../index.md) / [features](index.md) / ObservableDataModelAdapterOptions

# ObservableDataModelAdapterOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/ObservableDataModelAdapter.ts:108`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/ObservableDataModelAdapter.ts#L108)

**Usage**

```ts
interface ObservableDataModelAdapterOptions
```

Options for `createObservableDataModelFromGraph`.

## Import

```ts
import type { ObservableDataModelAdapterOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ObservableDataModelAdapterOptions
```

## Public Members

<a id="member-projection"></a>
- `projection: GraphProjection` — Graph projection function. See `GraphProjection`.
<a id="member-onerror"></a>
- `onError?: ((err: Error) => void)` — Logger for adapter-level errors (e.g., projection threw, listener threw). Defaults to `console.error`. Pass a custom logger to route errors into the host runtime's observability pipeline.
<a id="member-onwrite"></a>
- `onWrite?: ((path: string, value: JSONValue) => void | Promise<void>)` — Orchestrator write seam. When provided, `adapter.write(path, value)` awaits this callback. `set()` and `delete()` still throw `ReadOnlyMemoryGraphDataError` so React DataProvider cannot mutate the graph. Neural Computer's LLM handler calls `write()`, not `set()`. This is not a graph mutation DSL — the host maps `{path, value}` onto `entityManager` / `withTransaction`.

## See Also

[`createObservableDataModelFromGraph`](createObservableDataModelFromGraph.md) · [`GraphProjection`](GraphProjection.md) · [`JSONValue`](JSONValue.md) · [`ObservableDataModelShape`](ObservableDataModelShape.md) · [`ReadOnlyMemoryGraphDataError`](ReadOnlyMemoryGraphDataError.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/ObservableDataModelAdapter.ts#L108`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/ObservableDataModelAdapter.ts#L108)

<!-- END GENERATED -->
