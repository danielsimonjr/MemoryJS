[MemoryJS Reference](../../index.md) / [agent](index.md) / planValidation

# planValidation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/learning/RevisionValidator.ts:153`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RevisionValidator.ts#L153)

**Usage**

```ts
planValidation(revision, options)
```

Apply a revision to a scratch copy and select the tasks to validate, with the knowledge each one is solved with. Storage is read (to seed the scratch copy) but never written.

## Import

```ts
import { planValidation } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** revision - Revision to validate.
- **Param:** options - Affected tasks, prior feedback, sample size and repository.
- **Returns:** The plan, or `{ ok: false, reason }` when an op does not apply.
- **Throws:** RangeError when `validationSampleSize` is not a non-negative integer or an affected id is unknown.

### TypeScript signatures

```ts
function planValidation(revision: KnowledgeRevisionRecord, options: ValidationPlanOptions): Promise<ValidationPlanResult>
```

## See Also

[`decideValidation`](decideValidation.md) · [`RevisionValidator`](RevisionValidator.md) · [`ValidateOptions`](ValidateOptions.md) · [`ValidationPlan`](ValidationPlan.md) · [`ValidationPlanOptions`](ValidationPlanOptions.md) · [`ValidationPlanResult`](ValidationPlanResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/RevisionValidator.ts#L153`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RevisionValidator.ts#L153)

<!-- END GENERATED -->
