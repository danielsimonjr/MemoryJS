[MemoryJS Reference](../../index.md) / [agent](index.md) / WorkThread

# WorkThread

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/WorkThreadManager.ts:49`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/WorkThreadManager.ts#L49)

**Usage**

```ts
interface WorkThread
```

Represents a unit of work that can be assigned, tracked, and coordinated.

## Import

```ts
import type { WorkThread } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface WorkThread
```

## Public Members

<a id="member-id"></a>
- `id: string` — Unique thread identifier (thread_{timestamp}_{random})
<a id="member-title"></a>
- `title: string` — Short title describing the work
<a id="member-description"></a>
- `description?: string` — Optional longer description
<a id="member-status"></a>
- `status: WorkThreadStatus` — Current status
<a id="member-owner"></a>
- `owner?: string` — Agent ID currently working on this thread
<a id="member-parentid"></a>
- `parentId?: string` — Parent thread ID for decomposition
<a id="member-blockedby"></a>
- `blockedBy?: string[]` — IDs of threads blocking this one
<a id="member-priority"></a>
- `priority?: number` — Priority level (0-10, higher = more important)
<a id="member-createdat"></a>
- `createdAt: string` — ISO 8601 creation timestamp
<a id="member-updatedat"></a>
- `updatedAt: string` — ISO 8601 last update timestamp
<a id="member-metadata"></a>
- `metadata?: Record<string, unknown>` — Custom metadata

## See Also

[`BLOCKED_BY_RELATION`](BLOCKED_BY_RELATION.md) · [`CHILD_OF_RELATION`](CHILD_OF_RELATION.md) · [`CreateWorkThreadOptions`](CreateWorkThreadOptions.md) · [`decodeLegacyWorkThread`](decodeLegacyWorkThread.md) · [`migrateLegacyWorkThreads`](migrateLegacyWorkThreads.md) · [`WORK_THREAD_ENTITY_TYPE`](WORK_THREAD_ENTITY_TYPE.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/WorkThreadManager.ts#L49`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/WorkThreadManager.ts#L49)

<!-- END GENERATED -->
