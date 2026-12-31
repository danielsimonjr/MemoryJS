[MemoryJS Reference](../../index.md) / [agent](index.md) / LeafLearnerOptions

# LeafLearnerOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/LeafLearnerOptions.ts:94`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LeafLearnerOptions.ts#L94)

**Usage**

```ts
interface LeafLearnerOptions
```

Dependencies and settings of a LeafLearner.

## Import

```ts
import type { LeafLearnerOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface LeafLearnerOptions
```

## Public Members

<a id="member-repository"></a>
- `repository: KnowledgeRepository` — Repository `K` the learner reads, snapshots and revises.
<a id="member-traces"></a>
- `traces: LearningTrace` — Trace store; the learner state lives in its entities.
<a id="member-diagnoser"></a>
- `diagnoser: DiagnoserLike` — Diagnoser.
<a id="member-editor"></a>
- `editor: KnowledgeEditorLike` — Editor.
<a id="member-publisher"></a>
- `publisher?: { publish(dir: string, options?: { snapshotId?: string; }): Promise<unknown>; }` — Skill publisher, called after every accepted revision when `publishDir` is set.
<a id="member-publishdir"></a>
- `publishDir?: string` — Directory the publisher writes to.
<a id="member-role"></a>
- `role?: InstructionSetRole` — Role whose instructions the solver sees (default `solver`).
<a id="member-includetraceaddrs"></a>
- `includeTraceAddrs?: boolean` — Keep solver trace addresses on trace actions. Set only when an InteractionLog is configured; otherwise actions carry no addresses.

## See Also

[`DiagnoserLike`](DiagnoserLike.md) · [`KnowledgeEditorLike`](KnowledgeEditorLike.md) · [`LeafCallContext`](LeafCallContext.md) · [`LeafStartOptions`](LeafStartOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/LeafLearnerOptions.ts#L94`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LeafLearnerOptions.ts#L94)

<!-- END GENERATED -->
