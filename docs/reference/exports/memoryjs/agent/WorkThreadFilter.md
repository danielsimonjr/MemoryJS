[MemoryJS Reference](../../index.md) / [agent](index.md) / WorkThreadFilter

# WorkThreadFilter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/WorkThreadManager.ts:77`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/WorkThreadManager.ts#L77)

**Usage**

```ts
interface WorkThreadFilter
```

Filter criteria for listing work threads.

## Import

```ts
import type { WorkThreadFilter } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface WorkThreadFilter
```

## Public Members

<a id="member-status"></a>
- `status?: WorkThreadStatus[] | WorkThreadStatus` — Filter by status (single or multiple)
<a id="member-owner"></a>
- `owner?: string` — Filter by owner agent ID
<a id="member-parentid"></a>
- `parentId?: string` — Filter by parent thread ID

## See Also

[`BLOCKED_BY_RELATION`](BLOCKED_BY_RELATION.md) · [`CHILD_OF_RELATION`](CHILD_OF_RELATION.md) · [`CreateWorkThreadOptions`](CreateWorkThreadOptions.md) · [`decodeLegacyWorkThread`](decodeLegacyWorkThread.md) · [`migrateLegacyWorkThreads`](migrateLegacyWorkThreads.md) · [`WORK_THREAD_ENTITY_TYPE`](WORK_THREAD_ENTITY_TYPE.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/WorkThreadManager.ts#L77`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/WorkThreadManager.ts#L77)

<!-- END GENERATED -->
