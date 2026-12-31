[MemoryJS Reference](../../index.md) / [core](index.md) / ManagerContextOptions

# ManagerContextOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/core/ManagerContext.ts:54`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/ManagerContext.ts#L54)

**Usage**

```ts
interface ManagerContextOptions
```

Options for constructing a ManagerContext.

## Import

```ts
import type { ManagerContextOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ManagerContextOptions
```

## Public Members

<a id="member-storagepath"></a>
- `storagePath: string` — The storage file path. With `MEMORY_STORAGE_TYPE=postgres` it is the PostgreSQL connection string, and the storage gets it unchanged. A connection string is refused for the other storage types.
<a id="member-sidecarbasepath"></a>
- `sidecarBasePath?: string` — The base path of the sidecar files and folders (saved searches, tag aliases, ref index, observation columns, audit log, transition ledger, tiered index, procedural graph, backups, archives). They are named from this path as they are named from the storage path. `MEMORY_SIDECAR_BASE_PATH` gives the same value; the option wins. Required for PostgreSQL, where the connection string is no file path. Without it, the other storage types use the storage path.
<a id="member-storagetype"></a>
- `storageType?: "jsonl" | "sqlite"` — Default type when `MEMORY_STORAGE_TYPE` is unset; the env var wins when set.
<a id="member-defaultprojectid"></a>
- `defaultProjectId?: string` — *Unverified: no doc comment*
<a id="member-prospectivepredicateevaluator"></a>
- `prospectivePredicateEvaluator?: PredicateEvaluator` — Evaluator for conditional prospective-memory triggers.
<a id="member-enablecontradictiondetection"></a>
- `enableContradictionDetection?: boolean` — Needs an embedding provider; without one a warning is logged and nothing is wired.
<a id="member-contradictionthreshold"></a>
- `contradictionThreshold?: number` — Default 0.85.
<a id="member-skillpublishroot"></a>
- `skillPublishRoot?: string` — Confinement root of `skillPublisher`; default `process.cwd()`.

## See Also

[`KnowledgeGraphManager`](KnowledgeGraphManager.md) · [`ManagerContext`](ManagerContext.md) · [`BatchTransaction`](BatchTransaction.md) · [`canTransition`](canTransition.md) · [`createStorage`](createStorage.md) · [`createStorageFromPath`](createStorageFromPath.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/ManagerContext.ts#L54`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/ManagerContext.ts#L54)

<!-- END GENERATED -->
