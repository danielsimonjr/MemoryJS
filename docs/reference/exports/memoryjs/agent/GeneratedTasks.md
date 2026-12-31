[MemoryJS Reference](../../index.md) / [agent](index.md) / GeneratedTasks

# GeneratedTasks

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/bootstrap/PracticeTaskGenerator.ts:64`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/PracticeTaskGenerator.ts#L64)

**Usage**

```ts
interface GeneratedTasks
```

Result of {@link PracticeTaskGenerator.generate}.

## Import

```ts
import type { GeneratedTasks } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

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
- Source [`src/agent/bootstrap/PracticeTaskGenerator.ts#L64`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/PracticeTaskGenerator.ts#L64)

<!-- END GENERATED -->
