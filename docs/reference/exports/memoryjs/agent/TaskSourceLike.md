[MemoryJS Reference](../../index.md) / [agent](index.md) / TaskSourceLike

# TaskSourceLike

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/bootstrap/PracticeTaskGenerator.ts:40`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/PracticeTaskGenerator.ts#L40)

**Usage**

```ts
interface TaskSourceLike
```

Source shape the generator reads (metadata drives enumerate tasks).

## Import

```ts
import type { TaskSourceLike } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface TaskSourceLike
```

## Public Members

<a id="member-ref"></a>
- `ref: string` — Source reference.
<a id="member-metadata"></a>
- `metadata?: Record<string, unknown>` — Optional metadata.

## See Also

[`DEFAULT_TASK_COUNT`](DEFAULT_TASK_COUNT.md) · [`GeneratedTasks`](GeneratedTasks.md) · [`GenerateTasksInput`](GenerateTasksInput.md) · [`PracticeTaskGenerator`](PracticeTaskGenerator.md) · [`PracticeTaskGeneratorDeps`](PracticeTaskGeneratorDeps.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/PracticeTaskGenerator.ts#L40`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/PracticeTaskGenerator.ts#L40)

<!-- END GENERATED -->
