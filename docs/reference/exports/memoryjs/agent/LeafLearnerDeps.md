[MemoryJS Reference](../../index.md) / [agent](index.md) / LeafLearnerDeps

# LeafLearnerDeps

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/LeafLearnerDeps.ts:44`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/LeafLearnerDeps.ts#L44)

**Usage**

```ts
interface LeafLearnerDeps
```

The two callback adapters a {@link LeafLearner } is constructed with.

## Import

```ts
import type { LeafLearnerDeps } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface LeafLearnerDeps
```

## Public Members

<a id="member-diagnoser"></a>
- `diagnoser: DiagnoserLike` — Diagnoser adapter over {@link Diagnoser.diagnose}.
<a id="member-editor"></a>
- `editor: KnowledgeEditorLike` — Editor adapter over {@link KnowledgeEditor.edit}.

## See Also

[`createLeafLearnerDeps`](createLeafLearnerDeps.md) · [`LeafDepsParts`](LeafDepsParts.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/LeafLearnerDeps.ts#L44`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/LeafLearnerDeps.ts#L44)

<!-- END GENERATED -->
