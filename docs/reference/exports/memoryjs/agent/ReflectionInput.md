[MemoryJS Reference](../../index.md) / [agent](index.md) / ReflectionInput

# ReflectionInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/AgentReflectionManager.ts:59`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/AgentReflectionManager.ts#L59)

**Usage**

```ts
interface ReflectionInput
```

Input for `AgentReflectionManager.create`. The manager validates the evidence, summary and confidence before it writes the reflection.

## Import

```ts
import type { ReflectionInput } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ReflectionInput
```

## Public Members

<a id="member-scope"></a>
- `scope: ReflectionScope` — *Unverified: no doc comment*
<a id="member-evidence"></a>
- `evidence: string[]` — Non-empty array of entity names backing this reflection.
<a id="member-summary"></a>
- `summary: string` — Non-empty summary string.
<a id="member-generalization-confidence"></a>
- `generalization_confidence: number` — Confidence in `[0.0, 1.0]`.
<a id="member-keyinsights"></a>
- `keyInsights?: string[]` — Optional top-N pattern strings (≤ 5 enforced).
<a id="member-experiencetype"></a>
- `experienceType?: string` — *Unverified: no doc comment*
<a id="member-sourcesessionid"></a>
- `sourceSessionId?: string` — *Unverified: no doc comment*
<a id="member-sourceprojectid"></a>
- `sourceProjectId?: string` — *Unverified: no doc comment*

## See Also

[`AgentReflectionManager`](AgentReflectionManager.md) · [`ArchiveReflectionResult`](ArchiveReflectionResult.md) · [`ListReflectionsOptions`](ListReflectionsOptions.md) · [`ReflectionEntityOptions`](ReflectionEntityOptions.md) · [`ReflectionMemoryManager`](ReflectionMemoryManager.md) · [`ReflectionMemoryManagerConfig`](ReflectionMemoryManagerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/AgentReflectionManager.ts#L59`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/AgentReflectionManager.ts#L59)

<!-- END GENERATED -->
