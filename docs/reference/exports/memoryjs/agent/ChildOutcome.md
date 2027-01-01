[MemoryJS Reference](../../index.md) / [agent](index.md) / ChildOutcome

# ChildOutcome

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/revisionMergeShared.ts:13`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/revisionMergeShared.ts#L13)

**Usage**

```ts
interface ChildOutcome
```

Outcome of one child learner, as handed to RevisionMerger.merge.

## Import

```ts
import type { ChildOutcome } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ChildOutcome
```

## Public Members

<a id="member-label"></a>
- `label: string` — Child label (used in notes and provenance).
<a id="member-revision"></a>
- `revision: KnowledgeRevisionRecord` — The child's revision.
<a id="member-fixed"></a>
- `fixed: string[]` — Task ids the child fixed.
<a id="member-regressed"></a>
- `regressed: string[]` — Task ids the child regressed.
<a id="member-evidencedomains"></a>
- `evidenceDomains?: string[]` — Evidence domains backing the child's additions; falls back to each skill's `scope.domains`.

## See Also

[`RevisionMergerDeps`](RevisionMergerDeps.md) · [`RevisionMergeResult`](RevisionMergeResult.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/revisionMergeShared.ts#L13`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/revisionMergeShared.ts#L13)

<!-- END GENERATED -->
