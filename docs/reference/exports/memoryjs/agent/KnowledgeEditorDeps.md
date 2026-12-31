[MemoryJS Reference](../../index.md) / [agent](index.md) / KnowledgeEditorDeps

# KnowledgeEditorDeps

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/KnowledgeEditor.ts:96`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/KnowledgeEditor.ts#L96)

**Usage**

```ts
interface KnowledgeEditorDeps
```

Dependencies of {@link KnowledgeEditor}.

## Import

```ts
import type { KnowledgeEditorDeps } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface KnowledgeEditorDeps
```

## Public Members

<a id="member-skills"></a>
- `skills?: Pick<SkillManager, "get">` — Used to confirm that related skills exist before `skill.update`.
<a id="member-llmprovider"></a>
- `llmProvider?: PGCompletionProvider` — Optional LLM that drafts skill bodies; the deterministic composition runs when absent.

## See Also

[`KnowledgeEditContext`](KnowledgeEditContext.md) · [`KnowledgeEditor`](KnowledgeEditor.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/KnowledgeEditor.ts#L96`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/KnowledgeEditor.ts#L96)

<!-- END GENERATED -->
