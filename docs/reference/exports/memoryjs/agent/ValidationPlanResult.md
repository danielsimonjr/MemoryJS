[MemoryJS Reference](../../index.md) / [agent](index.md) / ValidationPlanResult

# ValidationPlanResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/learning/RevisionValidator.ts:79`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RevisionValidator.ts#L79)

**Usage**

```ts
type ValidationPlanResult
```

Result of planValidation. A rejected plan means the revision does not apply.

## Import

```ts
import type { ValidationPlanResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type ValidationPlanResult = { ok: true; plan: ValidationPlan } | { ok: false; reason: string };
```

## See Also

[`decideValidation`](decideValidation.md) · [`planValidation`](planValidation.md) · [`RevisionValidator`](RevisionValidator.md) · [`ValidateOptions`](ValidateOptions.md) · [`ValidationPlan`](ValidationPlan.md) · [`ValidationPlanOptions`](ValidationPlanOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/RevisionValidator.ts#L79`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RevisionValidator.ts#L79)

<!-- END GENERATED -->
