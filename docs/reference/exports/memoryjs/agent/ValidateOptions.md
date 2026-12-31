[MemoryJS Reference](../../index.md) / [agent](index.md) / ValidateOptions

# ValidateOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/RevisionValidator.ts:82`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/RevisionValidator.ts#L82)

**Usage**

```ts
interface ValidateOptions
```

Options for {@link RevisionValidator.validate}.

## Import

```ts
import type { ValidateOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ValidateOptions
```

## Public Members

<a id="member-validationrepeats"></a>
- `validationRepeats?: number` — Repeats per task; a task passes only if every repeat passes (default 1).
<a id="member-solver"></a>
- `solver: Solver` — Solver used for every solve call.
<a id="member-judge"></a>
- `judge: RubricJudge` — Judge used for every judge call.
<a id="member-signal"></a>
- `signal?: AbortSignal` — Abort signal; an abort during validation throws {@link AbortError}.
<a id="member-concurrency"></a>
- `concurrency?: number` — Maximum parallel calls (default 4).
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
- `seed?: string` — Seed for the deterministic sample (default {@link DEFAULT_VALIDATION_SEED}).

## See Also

[`decideValidation`](decideValidation.md) · [`planValidation`](planValidation.md) · [`RevisionValidator`](RevisionValidator.md) · [`ValidationPlan`](ValidationPlan.md) · [`ValidationPlanOptions`](ValidationPlanOptions.md) · [`ValidationPlanResult`](ValidationPlanResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/RevisionValidator.ts#L82`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/RevisionValidator.ts#L82)

<!-- END GENERATED -->
