[MemoryJS Reference](../../index.md) / [agent](index.md) / decideValidation

# decideValidation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/learning/RevisionValidator.ts:197`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RevisionValidator.ts#L197)

**Usage**

```ts
decideValidation(plan, passes)
```

Verdict for a plan from per-task pass results. A task missing from `passes` counts as failing.

## Import

```ts
import { decideValidation } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** plan - Plan the passes belong to.
- **Param:** passes - Pass per task id (every repeat already ANDed).
- **Returns:** Verdict with fixed, regressed and unchanged task ids.

### TypeScript signatures

```ts
function decideValidation(plan: ValidationPlan, passes: Readonly<Record<string, boolean>>): ValidationVerdictResult
```

## See Also

[`planValidation`](planValidation.md) · [`RevisionValidator`](RevisionValidator.md) · [`ValidateOptions`](ValidateOptions.md) · [`ValidationPlan`](ValidationPlan.md) · [`ValidationPlanOptions`](ValidationPlanOptions.md) · [`ValidationPlanResult`](ValidationPlanResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/RevisionValidator.ts#L197`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RevisionValidator.ts#L197)

<!-- END GENERATED -->
