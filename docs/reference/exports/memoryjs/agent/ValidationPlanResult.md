[MemoryJS Reference](../../index.md) / [agent](index.md) / ValidationPlanResult

# ValidationPlanResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/learning/RevisionValidator.ts:79`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/RevisionValidator.ts#L79)

**Usage**

```ts
type ValidationPlanResult
```

Result of {@link planValidation}. A rejected plan means the revision does not apply.

## Import

```ts
import type { ValidationPlanResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type ValidationPlanResult = { ok: true; plan: ValidationPlan } | { ok: false; reason: string };
```

## See Also

[`decideValidation`](decideValidation.md) · [`planValidation`](planValidation.md) · [`RevisionValidator`](RevisionValidator.md) · [`ValidateOptions`](ValidateOptions.md) · [`ValidationPlan`](ValidationPlan.md) · [`ValidationPlanOptions`](ValidationPlanOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/RevisionValidator.ts#L79`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/RevisionValidator.ts#L79)

<!-- END GENERATED -->
