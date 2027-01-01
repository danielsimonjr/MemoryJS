[MemoryJS Reference](../../index.md) / [core](index.md) / ObservationStoreStats

# ObservationStoreStats

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/core/ObservationStore.ts:29`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/ObservationStore.ts#L29)

**Usage**

```ts
interface ObservationStoreStats
```

Statistics snapshot.

## Import

```ts
import type { ObservationStoreStats } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ObservationStoreStats
```

## Public Members

<a id="member-uniqueobservations"></a>
- `uniqueObservations: number` — Number of unique observation strings currently held.
<a id="member-totalreferences"></a>
- `totalReferences: number` — Sum of all reference counts (i.e. logical observation count).
<a id="member-dedupratio"></a>
- `dedupRatio: number` — Approximate dedup ratio: totalReferences / uniqueObservations.
<a id="member-bytessaved"></a>
- `bytesSaved: number` — Total bytes saved vs storing every reference verbatim.

## See Also

[`ObservationStore`](ObservationStore.md) · [`BatchTransaction`](BatchTransaction.md) · [`canTransition`](canTransition.md) · [`createStorage`](createStorage.md) · [`createStorageFromPath`](createStorageFromPath.md) · [`DEFAULT_ENTITY_STATUS`](DEFAULT_ENTITY_STATUS.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/ObservationStore.ts#L29`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/ObservationStore.ts#L29)

<!-- END GENERATED -->
