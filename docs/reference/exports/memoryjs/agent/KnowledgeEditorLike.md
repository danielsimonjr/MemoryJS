[MemoryJS Reference](../../index.md) / [agent](index.md) / KnowledgeEditorLike

# KnowledgeEditorLike

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/LeafLearnerOptions.ts:75`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/LeafLearnerOptions.ts#L75)

**Usage**

```ts
interface KnowledgeEditorLike
```

Knowledge editor (RS-16 or a stub). Turns diagnoses into one revision and never writes to `K`.

## Import

```ts
import type { KnowledgeEditorLike } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface KnowledgeEditorLike
```

## Public Members

<a id="member-edit"></a>
- `edit(diagnoses: Diagnosis[], knowledge: LoadedKnowledge, signal?: AbortSignal, call?: LeafCallContext): Promise<KnowledgeRevisionRecord>` — Draft a revision from diagnoses.

## See Also

[`DiagnoserLike`](DiagnoserLike.md) · [`LeafCallContext`](LeafCallContext.md) · [`LeafLearnerOptions`](LeafLearnerOptions.md) · [`LeafStartOptions`](LeafStartOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/LeafLearnerOptions.ts#L75`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/LeafLearnerOptions.ts#L75)

<!-- END GENERATED -->
