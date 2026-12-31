[MemoryJS Reference](../../index.md) / [agent](index.md) / MergeOutcome

# MergeOutcome

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/RecursiveLearner.ts:101`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RecursiveLearner.ts#L101)

**Usage**

```ts
interface MergeOutcome
```

Outcome of RecursiveLearner.merge.

## Import

```ts
import type { MergeOutcome } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface MergeOutcome
```

## Public Members

<a id="member-verdict"></a>
- `verdict: "accept" | "none" | "reject"` — Validation verdict (`none` when there was no revision).
<a id="member-applied"></a>
- `applied: boolean` — Whether the merged revision was applied to the repository.
<a id="member-fixed"></a>
- `fixed: string[]` — Tasks the merged revision fixed.
<a id="member-regressed"></a>
- `regressed: string[]` — Tasks the merged revision regressed.
<a id="member-notes"></a>
- `notes: string[]` — Merge notes.
<a id="member-revisionid"></a>
- `revisionId?: string` — Id of the applied revision, when applied.

## See Also

[`MergeDeps`](MergeDeps.md) · [`RecursiveLearner`](RecursiveLearner.md) · [`RecursiveLearnerOptions`](RecursiveLearnerOptions.md) · [`RecursiveStartOptions`](RecursiveStartOptions.md) · [`ReflectDecision`](ReflectDecision.md) · [`SplitFn`](SplitFn.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/RecursiveLearner.ts#L101`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RecursiveLearner.ts#L101)

<!-- END GENERATED -->
