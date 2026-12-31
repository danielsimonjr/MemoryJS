[MemoryJS Reference](../../index.md) / [agent](index.md) / CreateWorkThreadOptions

# CreateWorkThreadOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/WorkThreadManager.ts:89`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/WorkThreadManager.ts#L89)

**Usage**

```ts
interface CreateWorkThreadOptions
```

Options for creating a work thread.

## Import

```ts
import type { CreateWorkThreadOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface CreateWorkThreadOptions
```

## Public Members

<a id="member-description"></a>
- `description?: string` — Optional description
<a id="member-parentid"></a>
- `parentId?: string` — Parent thread ID for decomposition
<a id="member-priority"></a>
- `priority?: number` — Priority level (0-10)
<a id="member-metadata"></a>
- `metadata?: Record<string, unknown>` — Custom metadata

## See Also

[`BLOCKED_BY_RELATION`](BLOCKED_BY_RELATION.md) · [`CHILD_OF_RELATION`](CHILD_OF_RELATION.md) · [`decodeLegacyWorkThread`](decodeLegacyWorkThread.md) · [`migrateLegacyWorkThreads`](migrateLegacyWorkThreads.md) · [`WORK_THREAD_ENTITY_TYPE`](WORK_THREAD_ENTITY_TYPE.md) · [`WorkThread`](WorkThread.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/WorkThreadManager.ts#L89`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/WorkThreadManager.ts#L89)

<!-- END GENERATED -->
