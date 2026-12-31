[MemoryJS Reference](../../index.md) / [agent](index.md) / ObservationDedupManagerConfig

# ObservationDedupManagerConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ObservationDedupManager.ts:74`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ObservationDedupManager.ts#L74)

**Usage**

```ts
interface ObservationDedupManagerConfig
```

Optional manager-level configuration (e.g. Jaccard threshold).

## Import

```ts
import type { ObservationDedupManagerConfig } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ObservationDedupManagerConfig
```

## Public Members

<a id="member-jaccardthreshold"></a>
- `jaccardThreshold?: number` — Threshold for `findJaccardDuplicates` (0..1). Default 0.85.

## See Also

[`DuplicateObservationGroup`](DuplicateObservationGroup.md) · [`DuplicateObservationOccurrence`](DuplicateObservationOccurrence.md) · [`ObservationDedupFilter`](ObservationDedupFilter.md) · [`ObservationDedupManager`](ObservationDedupManager.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ObservationDedupManager.ts#L74`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ObservationDedupManager.ts#L74)

<!-- END GENERATED -->
