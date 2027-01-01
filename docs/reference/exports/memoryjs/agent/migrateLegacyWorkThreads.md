[MemoryJS Reference](../../index.md) / [agent](index.md) / migrateLegacyWorkThreads

# migrateLegacyWorkThreads

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/WorkThreadManager.ts:729`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/WorkThreadManager.ts#L729)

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

### TypeScript signatures

```ts
function migrateLegacyWorkThreads(storage: IGraphStorage): Promise<number>
```

## See Also

[`BLOCKED_BY_RELATION`](BLOCKED_BY_RELATION.md) · [`CHILD_OF_RELATION`](CHILD_OF_RELATION.md) · [`CreateWorkThreadOptions`](CreateWorkThreadOptions.md) · [`decodeLegacyWorkThread`](decodeLegacyWorkThread.md) · [`WORK_THREAD_ENTITY_TYPE`](WORK_THREAD_ENTITY_TYPE.md) · [`WorkThread`](WorkThread.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/WorkThreadManager.ts#L729`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/WorkThreadManager.ts#L729)

<!-- END GENERATED -->
