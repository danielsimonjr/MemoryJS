[MemoryJS Reference](../../index.md) / [agent](index.md) / ObservationDedupManagerConfig

# ObservationDedupManagerConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ObservationDedupManager.ts:74`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ObservationDedupManager.ts#L74)

**Usage**

```ts
interface ObservationDedupManagerConfig
```

Optional manager-level configuration (e.g. Jaccard threshold).

## Import

```ts
import type { ObservationDedupManagerConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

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
- Source [`src/agent/ObservationDedupManager.ts#L74`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ObservationDedupManager.ts#L74)

<!-- END GENERATED -->
