[MemoryJS Reference](../../index.md) / [agent](index.md) / RevisionMerger

# RevisionMerger

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/learning/RevisionMerger.ts:36`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RevisionMerger.ts#L36)

**Usage**

```ts
new RevisionMerger(deps?)
```

Merges child knowledge revisions (spec RS-20).

## Import

```ts
import { RevisionMerger } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class RevisionMerger
new RevisionMerger(deps?: RevisionMergerDeps): RevisionMerger
```

## Public Members

<a id="member-merge"></a>
- `merge(children: ChildOutcome[], opts?: { baseSnapshotId: string; reason?: string; signal?: AbortSignal; }): Promise<RevisionMergeResult>` — Merge child revisions into one revision.

## See Also

[`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md) · [`AccountantState`](AccountantState.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/RevisionMerger.ts#L36`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RevisionMerger.ts#L36)

<!-- END GENERATED -->
