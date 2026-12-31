[MemoryJS Reference](../../index.md) / [agent](index.md) / RevisionMergerDeps

# RevisionMergerDeps

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/revisionMergeShared.ts:41`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/revisionMergeShared.ts#L41)

**Usage**

```ts
interface RevisionMergerDeps
```

Dependencies of {@link RevisionMerger }.

## Import

```ts
import type { RevisionMergerDeps } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface RevisionMergerDeps
```

## Public Members

<a id="member-llmprovider"></a>
- `llmProvider?: PGCompletionProvider` — Optional LLM used for reconciliation and generalization. Deterministic fallbacks without it.

## See Also

[`ChildOutcome`](ChildOutcome.md) · [`RevisionMergeResult`](RevisionMergeResult.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/revisionMergeShared.ts#L41`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/revisionMergeShared.ts#L41)

<!-- END GENERATED -->
