[MemoryJS Reference](../../index.md) / [agent](index.md) / WorkThreadStatus

# WorkThreadStatus

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/WorkThreadManager.ts:44`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/WorkThreadManager.ts#L44)

**Usage**

```ts
type WorkThreadStatus
```

Valid statuses for a work thread. - open: Available for claiming - active: Currently being worked on - blocked: Waiting on other threads - done: Completed (terminal) - cancelled: Cancelled (terminal)

## Import

```ts
import type { WorkThreadStatus } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type WorkThreadStatus = 'open' | 'active' | 'blocked' | 'done' | 'cancelled';
```

## See Also

[`BLOCKED_BY_RELATION`](BLOCKED_BY_RELATION.md) · [`CHILD_OF_RELATION`](CHILD_OF_RELATION.md) · [`CreateWorkThreadOptions`](CreateWorkThreadOptions.md) · [`decodeLegacyWorkThread`](decodeLegacyWorkThread.md) · [`migrateLegacyWorkThreads`](migrateLegacyWorkThreads.md) · [`WORK_THREAD_ENTITY_TYPE`](WORK_THREAD_ENTITY_TYPE.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/WorkThreadManager.ts#L44`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/WorkThreadManager.ts#L44)

<!-- END GENERATED -->
