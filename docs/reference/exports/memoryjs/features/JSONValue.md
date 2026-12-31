[MemoryJS Reference](../../index.md) / [features](index.md) / JSONValue

# JSONValue

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/features/ObservableDataModelAdapter.ts:28`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/ObservableDataModelAdapter.ts#L28)

**Usage**

```ts
type JSONValue
```

A JSON round-trippable value. Matches `@json-ui/core`'s `JSONValue` shape exactly; declared inline here to avoid a hard dependency on JSON-UI.

## Import

```ts
import type { JSONValue } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type JSONValue =
  | string
  | number
  | boolean
  | null
  | JSONValue[]
  | { [key: string]: JSONValue };
```

## See Also

[`createObservableDataModelFromGraph`](createObservableDataModelFromGraph.md) · [`GraphProjection`](GraphProjection.md) · [`ObservableDataModelAdapterOptions`](ObservableDataModelAdapterOptions.md) · [`ObservableDataModelShape`](ObservableDataModelShape.md) · [`ReadOnlyMemoryGraphDataError`](ReadOnlyMemoryGraphDataError.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/ObservableDataModelAdapter.ts#L28`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/ObservableDataModelAdapter.ts#L28)

<!-- END GENERATED -->
