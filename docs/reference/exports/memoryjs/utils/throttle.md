[MemoryJS Reference](../../index.md) / [utils](index.md) / throttle

# throttle

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/taskScheduler.ts:627`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/taskScheduler.ts#L627)

**Usage**

```ts
throttle(fn, limit)
```

Create a throttled version of a function.

## Import

```ts
import { throttle } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** fn - Function to throttle
- **Param:** limit - Minimum time between calls in milliseconds
- **Returns:** Throttled function

### TypeScript signatures

```ts
function throttle<T extends unknown[], R>(fn: (...args: T) => R, limit: number): (...args: T) => R | undefined
```

## See Also

[`batchProcess`](batchProcess.md) · [`debounce`](debounce.md) · [`QueueStats`](QueueStats.md) · [`rateLimitedProcess`](rateLimitedProcess.md) · [`Task`](Task.md) · [`TaskBatchOptions`](TaskBatchOptions.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/taskScheduler.ts#L627`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/taskScheduler.ts#L627)

<!-- END GENERATED -->
