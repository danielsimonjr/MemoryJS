[MemoryJS Reference](../../index.md) / [agent](index.md) / WorkThreadStatus

# WorkThreadStatus

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/WorkThreadManager.ts:44`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/WorkThreadManager.ts#L44)

**Usage**

```ts
type WorkThreadStatus
```

Valid statuses for a work thread.

## Import

```ts
import type { WorkThreadStatus } from '@danielsimonjr/memoryjs';
```

## Details

- open: Available for claiming
- active: Currently being worked on
- blocked: Waiting on other threads
- done: Completed (terminal)
- cancelled: Cancelled (terminal)

### TypeScript signatures

```ts
type WorkThreadStatus = 'open' | 'active' | 'blocked' | 'done' | 'cancelled';
```

## See Also

[`BLOCKED_BY_RELATION`](BLOCKED_BY_RELATION.md) · [`CHILD_OF_RELATION`](CHILD_OF_RELATION.md) · [`CreateWorkThreadOptions`](CreateWorkThreadOptions.md) · [`decodeLegacyWorkThread`](decodeLegacyWorkThread.md) · [`migrateLegacyWorkThreads`](migrateLegacyWorkThreads.md) · [`WORK_THREAD_ENTITY_TYPE`](WORK_THREAD_ENTITY_TYPE.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/WorkThreadManager.ts#L44`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/WorkThreadManager.ts#L44)

<!-- END GENERATED -->
