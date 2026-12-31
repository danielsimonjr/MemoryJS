[MemoryJS Reference](../../index.md) / [agent](index.md) / ReflectionMemoryManager

# ReflectionMemoryManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/AgentReflectionManager.ts:114`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/AgentReflectionManager.ts#L114)

**Usage**

```ts
new ReflectionMemoryManager(storage, entityManager, config?)
```

Writes, reads, lists and archives reflection entities.

## Import

```ts
import { ReflectionMemoryManager } from '@danielsimonjr/memoryjs';
```

## Details

- The manager deduplicates on a content hash of the scope and the sorted evidence. A reflection adds to its evidence entities and does not replace them.

### TypeScript signatures

```ts
class ReflectionMemoryManager
new ReflectionMemoryManager(storage: IGraphStorage, entityManager: EntityManager, config?: ReflectionManagerConfig): AgentReflectionManager
```

## Public Members

<a id="member-create"></a>
- `create(input: ReflectionInput, options?: ReflectionEntityOptions): Promise<ReflectionRecord>` — *Unverified: no doc comment*
<a id="member-list"></a>
- `list(options?: ListReflectionsOptions): Promise<ReflectionRecord[]>` — *Unverified: no doc comment*
<a id="member-getall"></a>
- `getAll(): Promise<ReflectionRecord[]>` — *Unverified: no doc comment*
<a id="member-getrelevantforsession"></a>
- `getRelevantForSession(sessionId: string, options?: RelevanceOptions): Promise<ReflectionRecord[]>` — *Unverified: no doc comment*
<a id="member-archive"></a>
- `archive(id: ReflectionId | string): Promise<ArchiveReflectionResult>` — *Unverified: no doc comment*

## See Also

[`AgentReflectionManager`](AgentReflectionManager.md) · [`ArchiveReflectionResult`](ArchiveReflectionResult.md) · [`ListReflectionsOptions`](ListReflectionsOptions.md) · [`ReflectionEntityOptions`](ReflectionEntityOptions.md) · [`ReflectionInput`](ReflectionInput.md) · [`ReflectionMemoryManagerConfig`](ReflectionMemoryManagerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/AgentReflectionManager.ts#L114`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/AgentReflectionManager.ts#L114)

<!-- END GENERATED -->
