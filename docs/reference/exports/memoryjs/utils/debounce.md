[MemoryJS Reference](../../index.md) / [utils](index.md) / debounce

# debounce

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/taskScheduler.ts:592`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/taskScheduler.ts#L592)

**Usage**

```ts
debounce(fn, delay)
```

Create a debounced version of a function.

## Import

```ts
import { debounce } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** fn - Function to debounce
- **Param:** delay - Delay in milliseconds
- **Returns:** Debounced function

### TypeScript signatures

```ts
function debounce<T extends unknown[], R>(fn: (...args: T) => R, delay: number): (...args: T) => Promise<R>
```

## See Also

[`batchProcess`](batchProcess.md) · [`QueueStats`](QueueStats.md) · [`rateLimitedProcess`](rateLimitedProcess.md) · [`Task`](Task.md) · [`TaskBatchOptions`](TaskBatchOptions.md) · [`TaskQueue`](TaskQueue.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/taskScheduler.ts#L592`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/taskScheduler.ts#L592)

<!-- END GENERATED -->
