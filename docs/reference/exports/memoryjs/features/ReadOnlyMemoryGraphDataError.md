[MemoryJS Reference](../../index.md) / [features](index.md) / ReadOnlyMemoryGraphDataError

# ReadOnlyMemoryGraphDataError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/features/ObservableDataModelAdapter.ts:62`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/ObservableDataModelAdapter.ts#L62)

**Usage**

```ts
new ReadOnlyMemoryGraphDataError(operation, path)
```

Thrown by the adapter's `set()` and `delete()` methods. Durable state writes go through memoryjs's own transaction API (`ctx.governanceManager. withTransaction`), not through `DataProvider`. The error message names the alternative so callers know where to route the write.

## Import

```ts
import { ReadOnlyMemoryGraphDataError } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class ReadOnlyMemoryGraphDataError
new ReadOnlyMemoryGraphDataError(operation: "set" | "delete", path: string): ReadOnlyMemoryGraphDataError
```

## Public Members

<a id="member-name"></a>
- `readonly name: "ReadOnlyMemoryGraphDataError"` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-stack"></a>
- `stack?: string` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: unknown` — *Unverified: no doc comment*

## See Also

[`createObservableDataModelFromGraph`](createObservableDataModelFromGraph.md) · [`GraphProjection`](GraphProjection.md) · [`JSONValue`](JSONValue.md) · [`ObservableDataModelAdapterOptions`](ObservableDataModelAdapterOptions.md) · [`ObservableDataModelShape`](ObservableDataModelShape.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/ObservableDataModelAdapter.ts#L62`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/ObservableDataModelAdapter.ts#L62)

<!-- END GENERATED -->
