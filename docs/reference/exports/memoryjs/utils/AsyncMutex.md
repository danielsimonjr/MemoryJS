[MemoryJS Reference](../../index.md) / [utils](index.md) / AsyncMutex

# AsyncMutex

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/AsyncMutex.ts:39`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/AsyncMutex.ts#L39)

**Usage**

```ts
new AsyncMutex(options?)
```

FIFO promise mutex with a bounded queue, a head-of-queue timeout, per-request cancellation and idempotent release functions.

## Import

```ts
import { AsyncMutex } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class AsyncMutex
new AsyncMutex(options?: AsyncMutexOptions): AsyncMutex
```

## Public Members

<a id="member-acquire"></a>
- `acquire(options?: AcquireOptions): Promise<() => void>` — Acquire the lock. Returns a release function. If the lock is held, waits in a FIFO queue. Rejects if the queue is full, if `options.signal` aborts while the request is queued, or if the waiter spends longer than `timeoutMs` at the HEAD of the queue. The returned release function is idempotent: only its first call releases the lock, so a duplicate call cannot release a later holder's lock. The deadline bounds **one critical section** - the time from becoming next in line to being granted the lock - not the whole drain ahead of the waiter. Arming it at enqueue instead (the behaviour before 2026-09-13) made the effective budget `timeoutMs / queueDepth`, which contradicted this class's own defaults: at `maxQueueLength` 1000 a full queue allowed 30 ms per operation, so a slow CI runner timed out on work that was progressing normally. Per-op cost is flat (~5 ms measured at depths 10-200), so a stalled holder - not a deep queue - is the condition worth reporting.
<a id="member-islocked"></a>
- `isLocked: boolean` — *Unverified: no doc comment*
<a id="member-queuelength"></a>
- `queueLength: number` — *Unverified: no doc comment*

## See Also

[`AcquireOptions`](AcquireOptions.md) · [`AsyncMutexOptions`](AsyncMutexOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`addToSetBucket`](addToSetBucket.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/AsyncMutex.ts#L39`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/AsyncMutex.ts#L39)

<!-- END GENERATED -->
