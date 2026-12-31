[MemoryJS Reference](../../index.md) / [agent](index.md) / ObservationDedupManager

# ObservationDedupManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/ObservationDedupManager.ts:84`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ObservationDedupManager.ts#L84)

**Usage**

```ts
new ObservationDedupManager(storage, config?)
```

Finds observations that repeat across different entities.

## Import

```ts
import { ObservationDedupManager } from '@danielsimonjr/memoryjs';
```

## Details

- The manager reports exact and near-duplicate groups. It does not write to storage.

### TypeScript signatures

```ts
class ObservationDedupManager
new ObservationDedupManager(storage: IGraphStorage, config?: ObservationDedupManagerConfig): ObservationDedupManager
```

## Public Members

<a id="member-findduplicateobservations"></a>
- `findDuplicateObservations(options?: ObservationDedupFilter): Promise<DuplicateObservationGroup[]>` — Find verbatim (after normalization) duplicate observations across entities. Cheap — single graph load, hash-bucketed.
<a id="member-findjaccardduplicates"></a>
- `findJaccardDuplicates(options?: ObservationDedupFilter): Promise<DuplicateObservationGroup[]>` — Find near-duplicate observations via token Jaccard similarity. More expensive (O(o²)). Skips pairs already caught by the exact tier so the output is genuinely additive.

## See Also

[`DuplicateObservationGroup`](DuplicateObservationGroup.md) · [`DuplicateObservationOccurrence`](DuplicateObservationOccurrence.md) · [`ObservationDedupFilter`](ObservationDedupFilter.md) · [`ObservationDedupManagerConfig`](ObservationDedupManagerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ObservationDedupManager.ts#L84`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ObservationDedupManager.ts#L84)

<!-- END GENERATED -->
