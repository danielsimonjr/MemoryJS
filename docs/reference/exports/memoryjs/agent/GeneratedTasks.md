[MemoryJS Reference](../../index.md) / [agent](index.md) / GeneratedTasks

# GeneratedTasks

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/bootstrap/PracticeTaskGenerator.ts:64`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/PracticeTaskGenerator.ts#L64)

**Usage**

```ts
interface GeneratedTasks
```

Result of PracticeTaskGenerator.generate.

## Import

```ts
import type { GeneratedTasks } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface GeneratedTasks
```

## Public Members

<a id="member-tasks"></a>
- `tasks: TaskRecord[]` — Tasks, persisted as `task` entities.
<a id="member-audit"></a>
- `audit: RubricIssue[]` — Rubric defects found by `RubricAudit`; the flagged tasks are still returned.

## See Also

[`DEFAULT_TASK_COUNT`](DEFAULT_TASK_COUNT.md) · [`GenerateTasksInput`](GenerateTasksInput.md) · [`PracticeTaskGenerator`](PracticeTaskGenerator.md) · [`PracticeTaskGeneratorDeps`](PracticeTaskGeneratorDeps.md) · [`TaskSourceLike`](TaskSourceLike.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/PracticeTaskGenerator.ts#L64`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/PracticeTaskGenerator.ts#L64)

<!-- END GENERATED -->
