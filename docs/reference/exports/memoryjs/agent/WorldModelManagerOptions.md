[MemoryJS Reference](../../index.md) / [agent](index.md) / WorldModelManagerOptions

# WorldModelManagerOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/world/WorldModelManager.ts:31`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/world/WorldModelManager.ts#L31)

**Usage**

```ts
interface WorldModelManagerOptions
```

Options for WorldModelManager.

## Import

```ts
import type { WorldModelManagerOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface WorldModelManagerOptions
```

## Public Members

<a id="member-maxsnapshotsize"></a>
- `maxSnapshotSize?: number` — Cap on snapshot size — keeps the snapshot small enough to roundtrip through `worker_threads` or to persist as a single observation. Default: 1000 entities.

## See Also

[`WorldModelManager`](WorldModelManager.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/world/WorldModelManager.ts#L31`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/world/WorldModelManager.ts#L31)

<!-- END GENERATED -->
