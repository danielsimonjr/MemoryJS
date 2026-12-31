[MemoryJS Reference](../../index.md) / [utils](index.md) / AcquireOptions

# AcquireOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/AsyncMutex.ts:20`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/AsyncMutex.ts#L20)

**Usage**

```ts
interface AcquireOptions
```

Options for a single {@link AsyncMutex.acquire} call.

## Import

```ts
import type { AcquireOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface AcquireOptions
```

## Public Members

<a id="member-signal"></a>
- `signal?: AbortSignal` — Cancels the request while it waits in the queue. A cancelled request is removed from the queue and never gets the lock. The signal has no effect after the lock is granted: the holder decides when its operation ends.

## See Also

[`AsyncMutex`](AsyncMutex.md) · [`AsyncMutexOptions`](AsyncMutexOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`addToSetBucket`](addToSetBucket.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/AsyncMutex.ts#L20`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/AsyncMutex.ts#L20)

<!-- END GENERATED -->
