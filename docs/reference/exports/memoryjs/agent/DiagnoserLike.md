[MemoryJS Reference](../../index.md) / [agent](index.md) / DiagnoserLike

# DiagnoserLike

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/LeafLearnerOptions.ts:56`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LeafLearnerOptions.ts#L56)

**Usage**

```ts
interface DiagnoserLike
```

Diagnoser (RS-15 or a stub). Receives failed tasks with their feedback and any solver answer, and returns diagnoses.

## Import

```ts
import type { DiagnoserLike } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface DiagnoserLike
```

## Public Members

<a id="member-diagnose"></a>
- `diagnose(failed: Array<{ task: TaskRecord; feedback: Feedback; answer?: SolveResult; }>, knowledge: LoadedKnowledge, signal?: AbortSignal, call?: LeafCallContext): Promise<Diagnosis[]>` — Diagnose failed tasks.

## See Also

[`KnowledgeEditorLike`](KnowledgeEditorLike.md) · [`LeafCallContext`](LeafCallContext.md) · [`LeafLearnerOptions`](LeafLearnerOptions.md) · [`LeafStartOptions`](LeafStartOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/LeafLearnerOptions.ts#L56`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LeafLearnerOptions.ts#L56)

<!-- END GENERATED -->
