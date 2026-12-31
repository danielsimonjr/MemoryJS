[MemoryJS Reference](../../index.md) / [agent](index.md) / RevisionMergeResult

# RevisionMergeResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/revisionMergeShared.ts:27`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/revisionMergeShared.ts#L27)

**Usage**

```ts
interface RevisionMergeResult
```

Result of {@link RevisionMerger.merge }.

## Import

```ts
import type { RevisionMergeResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface RevisionMergeResult
```

## Public Members

<a id="member-revision"></a>
- `revision: KnowledgeRevisionRecord` — The merged revision (not validated or applied).
<a id="member-dedupedskilladds"></a>
- `dedupedSkillAdds: number` — Number of `skill.add` ops removed as near-duplicates.
<a id="member-reconciled"></a>
- `reconciled: { target: string; keptFrom: string; droppedFrom: string[]; }[]` — Conflicting target groups and which child's op was kept.
<a id="member-generalized"></a>
- `generalized: { kind: string; from: string[]; domains: string[]; }[]` — Skill additions generalized from several children.
<a id="member-notes"></a>
- `notes: string[]` — Human-readable log of the merge decisions.

## See Also

[`ChildOutcome`](ChildOutcome.md) · [`RevisionMergerDeps`](RevisionMergerDeps.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/revisionMergeShared.ts#L27`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/revisionMergeShared.ts#L27)

<!-- END GENERATED -->
