[MemoryJS Reference](../../index.md) / [utils](index.md) / AsyncMutexOptions

# AsyncMutexOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/AsyncMutex.ts:12`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/AsyncMutex.ts#L12)

**Usage**

```ts
interface AsyncMutexOptions
```

Async Mutex

## Import

```ts
import type { AsyncMutexOptions } from '@danielsimonjr/memoryjs';
```

## Details

- Promise-based mutual exclusion for serializing async operations.
- **Scope:** one instance coordinates callers inside ONE process. It cannot coordinate a second process that opens the same file.

### TypeScript signatures

```ts
interface AsyncMutexOptions
```

## Public Members

<a id="member-maxqueuelength"></a>
- `maxQueueLength?: number` — Maximum queue length before rejecting new acquire calls (default: 1000)
<a id="member-timeoutms"></a>
- `timeoutMs?: number` — Timeout in ms for acquiring the lock (default: 30000). 0 = no timeout.

## See Also

[`AcquireOptions`](AcquireOptions.md) · [`AsyncMutex`](AsyncMutex.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`addToSetBucket`](addToSetBucket.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/AsyncMutex.ts#L12`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/AsyncMutex.ts#L12)

<!-- END GENERATED -->
