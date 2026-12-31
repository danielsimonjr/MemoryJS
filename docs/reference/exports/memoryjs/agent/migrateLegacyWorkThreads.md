[MemoryJS Reference](../../index.md) / [agent](index.md) / migrateLegacyWorkThreads

# migrateLegacyWorkThreads

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/WorkThreadManager.ts:729`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/WorkThreadManager.ts#L729)

**Usage**

```ts
migrateLegacyWorkThreads(storage)
```

Scan every `entityType: 'work_thread'` entity and migrate any that still use the legacy single-JSON-observation encoding to the decomposed shape (scalar observation lines + `child_of` / `blocked_by` relations). Mirrors `migrateLegacyProcedures`.

## Import

```ts
import { migrateLegacyWorkThreads } from '@danielsimonjr/memoryjs';
```

## Details

- **Returns:** Number of threads migrated.

## TypeScript Signatures

```ts
function migrateLegacyWorkThreads(storage: IGraphStorage): Promise<number>
```

## See Also

[`BLOCKED_BY_RELATION`](BLOCKED_BY_RELATION.md) · [`CHILD_OF_RELATION`](CHILD_OF_RELATION.md) · [`CreateWorkThreadOptions`](CreateWorkThreadOptions.md) · [`decodeLegacyWorkThread`](decodeLegacyWorkThread.md) · [`WORK_THREAD_ENTITY_TYPE`](WORK_THREAD_ENTITY_TYPE.md) · [`WorkThread`](WorkThread.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/WorkThreadManager.ts#L729`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/WorkThreadManager.ts#L729)

<!-- END GENERATED -->
