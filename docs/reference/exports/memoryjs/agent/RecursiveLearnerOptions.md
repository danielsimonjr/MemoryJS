[MemoryJS Reference](../../index.md) / [agent](index.md) / RecursiveLearnerOptions

# RecursiveLearnerOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/RecursiveLearner.ts:44`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RecursiveLearner.ts#L44)

**Usage**

```ts
interface RecursiveLearnerOptions
```

Dependencies and settings of a RecursiveLearner.

## Import

```ts
import type { RecursiveLearnerOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RecursiveLearnerOptions
```

## Public Members

<a id="member-repository"></a>
- `repository: KnowledgeRepository` — Repository `K` the run reads and revises (live, or a parent's overlay when nested).
<a id="member-traces"></a>
- `traces: LearningTrace` — Trace store.
<a id="member-storage"></a>
- `storage: IGraphStorage` — Storage holding the traces (child revisions are persisted on them).
<a id="member-entitymanager"></a>
- `entityManager: EntityManager` — Write path for trace entities.
<a id="member-diagnoser"></a>
- `diagnoser: DiagnoserLike` — Diagnoser used by leaf children.
<a id="member-editor"></a>
- `editor: KnowledgeEditorLike` — Editor used by leaf children.
<a id="member-reflector"></a>
- `reflector: LearningReflector` — Reflector that writes one reflection per round.
<a id="member-split"></a>
- `split?: ((name: SplitStrategyName, tasks: TaskRecord[], ctx?: SplitContext) => Promise<TaskSubset[]>)` — Split function (default: the 5A defaultSplit).
<a id="member-merger"></a>
- `merger?: Pick<RevisionMerger, "merge">` — Revision merger (default: `new RevisionMerger()`).
<a id="member-validator"></a>
- `validator?: RevisionValidator` — Revision validator (default: `new RevisionValidator()`).
<a id="member-includetraceaddrs"></a>
- `includeTraceAddrs?: boolean` — Keep solver trace addresses on leaf trace actions.
<a id="member-publisher"></a>
- `publisher?: { publish(dir: string, options?: { snapshotId?: string; }): Promise<unknown>; }` — Publisher called with the new snapshot after every accepted revision of the root run. Children never publish (their overlays are not the live repository). Failures are noted, never thrown.
<a id="member-publishdir"></a>
- `publishDir?: string` — Directory the publisher writes to (publishing is skipped when unset).

## See Also

[`MergeDeps`](MergeDeps.md) · [`MergeOutcome`](MergeOutcome.md) · [`RecursiveLearner`](RecursiveLearner.md) · [`RecursiveStartOptions`](RecursiveStartOptions.md) · [`ReflectDecision`](ReflectDecision.md) · [`SplitFn`](SplitFn.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/RecursiveLearner.ts#L44`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RecursiveLearner.ts#L44)

<!-- END GENERATED -->
