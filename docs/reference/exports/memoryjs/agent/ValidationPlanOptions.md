[MemoryJS Reference](../../index.md) / [agent](index.md) / ValidationPlanOptions

# ValidationPlanOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/RevisionValidator.ts:47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RevisionValidator.ts#L47)

**Usage**

```ts
interface ValidationPlanOptions
```

Inputs shared by planning and validation.

## Import

```ts
import type { ValidationPlanOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ValidationPlanOptions
```

## Public Members

<a id="member-repository"></a>
- `repository: KnowledgeRepository` — Repository whose scratch copy the revision is applied to.
<a id="member-affectedtaskids"></a>
- `affectedTaskIds: string[]` — Tasks whose previous feedback failed and that the revision should fix.
<a id="member-alltasks"></a>
- `allTasks: TaskRecord[]` — Every task of the learning run.
<a id="member-priorfeedback"></a>
- `priorFeedback: Record<string, Feedback>` — Feedback from the round the revision was derived from, keyed by task id.
<a id="member-validationsamplesize"></a>
- `validationSampleSize: number` — Number of previously passing tasks to sample (stratified by category).
<a id="member-role"></a>
- `role?: InstructionSetRole` — Role whose instructions are rendered (default `solver`).
<a id="member-budgettokens"></a>
- `budgetTokens?: number` — Token budget per rendered knowledge (default 4000).
<a id="member-seed"></a>
- `seed?: string` — Seed for the deterministic sample (default DEFAULT_VALIDATION_SEED).

## See Also

[`decideValidation`](decideValidation.md) · [`planValidation`](planValidation.md) · [`RevisionValidator`](RevisionValidator.md) · [`ValidateOptions`](ValidateOptions.md) · [`ValidationPlan`](ValidationPlan.md) · [`ValidationPlanResult`](ValidationPlanResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/RevisionValidator.ts#L47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RevisionValidator.ts#L47)

<!-- END GENERATED -->
