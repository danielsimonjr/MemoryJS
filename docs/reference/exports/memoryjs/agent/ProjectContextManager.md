[MemoryJS Reference](../../index.md) / [agent](index.md) / ProjectContextManager

# ProjectContextManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/ProjectContextManager.ts:64`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ProjectContextManager.ts#L64)

**Usage**

```ts
new ProjectContextManager(storage, entityManager, config?)
```

Stores one structured project-context record for each project id.

## Import

```ts
import { ProjectContextManager } from '@danielsimonjr/memoryjs';
```

## Details

- An upsert appends and deduplicates arrays and overwrites scalars. `forContext` renders the record as prose within a character budget.

### TypeScript signatures

```ts
class ProjectContextManager
new ProjectContextManager(storage: IGraphStorage, entityManager: EntityManager, config?: ProjectContextManagerConfig): ProjectContextManager
```

## Public Members

<a id="member-upsert"></a>
- `upsert(projectId: string, input: ProjectContextUpsertInput): Promise<ProjectContextRecord>` — Create or merge a `ProjectContextRecord`. Array fields append + dedup; scalar `lastUpdated` overwrites. OCC-protected on updates.
<a id="member-get"></a>
- `get(projectId: string): ProjectContextRecord | undefined` — Sync lookup. The storage must have loaded its file before the call: on a storage that has not, the name index is empty and the lookup returns `undefined`. Every async method of this class loads first. On a storage that cannot load synchronously (JSONL segment mode, a file read by mmap) and has not loaded yet, this method throws `StorageNotLoadedError`: call `await storage.ensureLoaded()` first.
<a id="member-appendfact"></a>
- `appendFact(projectId: string, fact: string): Promise<ProjectContextRecord>` — *Unverified: no doc comment*
<a id="member-appendconvention"></a>
- `appendConvention(projectId: string, convention: string): Promise<ProjectContextRecord>` — *Unverified: no doc comment*
<a id="member-appendcommand"></a>
- `appendCommand(projectId: string, command: ProjectContextCommand): Promise<ProjectContextRecord>` — *Unverified: no doc comment*
<a id="member-appendglossaryterm"></a>
- `appendGlossaryTerm(projectId: string, entry: ProjectContextGlossaryTerm): Promise<ProjectContextRecord>` — *Unverified: no doc comment*
<a id="member-removefact"></a>
- `removeFact(projectId: string, fact: string): Promise<boolean>` — *Unverified: no doc comment*
<a id="member-removeconvention"></a>
- `removeConvention(projectId: string, convention: string): Promise<boolean>` — *Unverified: no doc comment*
<a id="member-removecommand"></a>
- `removeCommand(projectId: string, commandName: string): Promise<boolean>` — *Unverified: no doc comment*
<a id="member-removeglossaryterm"></a>
- `removeGlossaryTerm(projectId: string, term: string): Promise<boolean>` — *Unverified: no doc comment*
<a id="member-clear"></a>
- `clear(projectId: string): Promise<boolean>` — Wipe the four arrays but keep the entity.
<a id="member-forcontext"></a>
- `forContext(projectId: string, options?: ForContextOptions): Promise<string>` — Render the project context as a prose summary suitable for the Phase PC B wakeUp L0 layer. Empty string when there is no record for `projectId`. Honors `budgetChars` (defaults to manager config), truncating with an ellipsis when the rendered prose exceeds it.

## See Also

[`ForContextOptions`](ForContextOptions.md) · [`ProjectContextManagerConfig`](ProjectContextManagerConfig.md) · [`ProjectContextUpsertInput`](ProjectContextUpsertInput.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ProjectContextManager.ts#L64`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ProjectContextManager.ts#L64)

<!-- END GENERATED -->
