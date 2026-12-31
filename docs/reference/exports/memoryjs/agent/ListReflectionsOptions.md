[MemoryJS Reference](../../index.md) / [agent](index.md) / ListReflectionsOptions

# ListReflectionsOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/AgentReflectionManager.ts:85`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/AgentReflectionManager.ts#L85)

**Usage**

```ts
interface ListReflectionsOptions
```

Filters for `AgentReflectionManager.list`. All fields are optional. An empty object lists every reflection that is not archived.

## Import

```ts
import type { ListReflectionsOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ListReflectionsOptions
```

## Public Members

<a id="member-scope"></a>
- `scope?: ReflectionScope` — *Unverified: no doc comment*
<a id="member-sourcesessionid"></a>
- `sourceSessionId?: string` — *Unverified: no doc comment*
<a id="member-sourceprojectid"></a>
- `sourceProjectId?: string` — *Unverified: no doc comment*
<a id="member-minconfidence"></a>
- `minConfidence?: number` — Minimum `generalization_confidence` (inclusive).
<a id="member-includearchived"></a>
- `includeArchived?: boolean` — Include archived reflections (default false).
<a id="member-limit"></a>
- `limit?: number` — *Unverified: no doc comment*

## See Also

[`AgentReflectionManager`](AgentReflectionManager.md) · [`ArchiveReflectionResult`](ArchiveReflectionResult.md) · [`ReflectionEntityOptions`](ReflectionEntityOptions.md) · [`ReflectionInput`](ReflectionInput.md) · [`ReflectionMemoryManager`](ReflectionMemoryManager.md) · [`ReflectionMemoryManagerConfig`](ReflectionMemoryManagerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/AgentReflectionManager.ts#L85`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/AgentReflectionManager.ts#L85)

<!-- END GENERATED -->
