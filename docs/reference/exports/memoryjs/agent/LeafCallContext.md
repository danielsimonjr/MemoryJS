[MemoryJS Reference](../../index.md) / [agent](index.md) / LeafCallContext

# LeafCallContext

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/LeafLearnerOptions.ts:35`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/LeafLearnerOptions.ts#L35)

**Usage**

```ts
interface LeafCallContext
```

Round context passed as the last argument of a diagnoser or editor call. The learner always supplies it; a stub may ignore it. Built by `LeafRound.callContextOf`.

## Import

```ts
import type { LeafCallContext } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface LeafCallContext
```

## Public Members

<a id="member-traceid"></a>
- `traceId: string` — Root trace id of the run (part of the failure-record dedup key).
<a id="member-dedup"></a>
- `dedup?: FailureDedupStore` — Durable failure-record dedup store backed by the persisted run (diagnose calls only).
<a id="member-round"></a>
- `round: number` — Learning round (0-based).
<a id="member-basesnapshotid"></a>
- `baseSnapshotId: string` — Snapshot the round started from (the OCC base of the revision).
<a id="member-tasks"></a>
- `tasks: Record<string, TaskRecord>` — Run tasks keyed by id.
<a id="member-results"></a>
- `results: Record<string, SolveResult>` — Solver results keyed by task id (answer text when this process still holds it).
<a id="member-feedback"></a>
- `feedback: Record<string, Feedback>` — Judged feedback keyed by task id.

## See Also

[`DiagnoserLike`](DiagnoserLike.md) · [`KnowledgeEditorLike`](KnowledgeEditorLike.md) · [`LeafLearnerOptions`](LeafLearnerOptions.md) · [`LeafStartOptions`](LeafStartOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/LeafLearnerOptions.ts#L35`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/LeafLearnerOptions.ts#L35)

<!-- END GENERATED -->
