[MemoryJS Reference](../../index.md) / [utils](index.md) / CompressedMapOptions

# CompressedMapOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/compression/CompressedMap.ts:38`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compression/CompressedMap.ts#L38)

**Usage**

```ts
interface CompressedMapOptions
```

Options for a `CompressedMap`.

## Import

```ts
import type { CompressedMapOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface CompressedMapOptions<V = unknown>
```

## Public Members

<a id="member-hotthreshold"></a>
- `hotThreshold?: number` — Number of recent unique keys to keep uncompressed. Default: 1000.
<a id="member-adapter"></a>
- `adapter?: ICompressionAdapter` — Adapter for compressing cold entries. Default: ZlibCompressionAdapter.
<a id="member-serialize"></a>
- `serialize?: ((value: V) => string)` — Function that serializes V to a string before compression. Default: JSON.stringify. Callers with knowledge of their V (e.g. already- serialized strings) can pass `(v) => v as string` to skip the extra JSON round-trip.
<a id="member-deserialize"></a>
- `deserialize?: ((raw: string) => V)` — Reverse of `serialize`. Default: JSON.parse.
<a id="member-oninsert"></a>
- `onInsert?: (() => void)` — Optional hook invoked after a successful insertion.

## See Also

[`CompressedMap`](CompressedMap.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`addToSetBucket`](addToSetBucket.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/compression/CompressedMap.ts#L38`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compression/CompressedMap.ts#L38)

<!-- END GENERATED -->
