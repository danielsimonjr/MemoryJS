[MemoryJS Reference](../../index.md) / [agent](index.md) / ValidationPlan

# ValidationPlan

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/RevisionValidator.ts:67`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RevisionValidator.ts#L67)

**Usage**

```ts
interface ValidationPlan
```

What to solve and judge for one validation, with the scratch knowledge for each task.

## Import

```ts
import type { ValidationPlan } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ValidationPlan
```

## Public Members

<a id="member-affected"></a>
- `affected: string[]` — Affected task ids, in `allTasks` order.
<a id="member-sample"></a>
- `sample: string[]` — Sampled task ids, in `allTasks` order.
<a id="member-tasks"></a>
- `tasks: TaskRecord[]` — Affected and sampled tasks, in `allTasks` order.
<a id="member-knowledge"></a>
- `knowledge: Record<string, LoadedKnowledge>` — Knowledge rendered from the scratch copy, keyed by task id.

## See Also

[`decideValidation`](decideValidation.md) · [`planValidation`](planValidation.md) · [`RevisionValidator`](RevisionValidator.md) · [`ValidateOptions`](ValidateOptions.md) · [`ValidationPlanOptions`](ValidationPlanOptions.md) · [`ValidationPlanResult`](ValidationPlanResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/RevisionValidator.ts#L67`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RevisionValidator.ts#L67)

<!-- END GENERATED -->
