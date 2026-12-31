[MemoryJS Reference](../../index.md) / [features](index.md) / ObservableDataModelShape

# ObservableDataModelShape

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/ObservableDataModelAdapter.ts:43`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/ObservableDataModelAdapter.ts#L43)

**Usage**

```ts
interface ObservableDataModelShape
```

Structural match for JSON-UI's `ObservableDataModel` interface from `@json-ui/core`'s `runtime.ts`. Declared locally so the adapter does not import `@json-ui/core` at runtime. Any consumer passing the adapter into `<DataProvider store={adapter} />` gets structural type-compatibility automatically — TypeScript's structural typing matches on method shapes.

## Import

```ts
import type { ObservableDataModelShape } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ObservableDataModelShape
```

## Public Members

<a id="member-get"></a>
- `get(path: string): JSONValue | undefined` — *Unverified: no doc comment*
<a id="member-set"></a>
- `set(path: string, value: JSONValue): void` — *Unverified: no doc comment*
<a id="member-delete"></a>
- `delete(path: string): void` — *Unverified: no doc comment*
<a id="member-write"></a>
- `write(path: string, value: JSONValue): void | Promise<void>` — Orchestrator write seam (Neural Computer LLM handler). React DataProvider never calls this; it uses `set()`, which still throws.
<a id="member-snapshot"></a>
- `snapshot(): Readonly<Record<string, JSONValue>>` — *Unverified: no doc comment*
<a id="member-subscribe"></a>
- `subscribe(callback: () => void): () => void` — *Unverified: no doc comment*

## See Also

[`createObservableDataModelFromGraph`](createObservableDataModelFromGraph.md) · [`GraphProjection`](GraphProjection.md) · [`JSONValue`](JSONValue.md) · [`ObservableDataModelAdapterOptions`](ObservableDataModelAdapterOptions.md) · [`ReadOnlyMemoryGraphDataError`](ReadOnlyMemoryGraphDataError.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/ObservableDataModelAdapter.ts#L43`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/ObservableDataModelAdapter.ts#L43)

<!-- END GENERATED -->
