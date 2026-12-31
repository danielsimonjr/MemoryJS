[MemoryJS Reference](../../index.md) / [utils](index.md) / EntityValidationResult

# EntityValidationResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/EntityValidator.ts:65`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/EntityValidator.ts#L65)

**Usage**

```ts
interface EntityValidationResult
```

Complete validation result for an entity.

## Import

```ts
import type { EntityValidationResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface EntityValidationResult
```

## Public Members

<a id="member-isvalid"></a>
- `isValid: boolean` — Whether entity is valid
<a id="member-errors"></a>
- `errors: EntityValidationIssue[]` — Validation errors
<a id="member-warnings"></a>
- `warnings: EntityValidationIssue[]` — Validation warnings
<a id="member-entity"></a>
- `entity: Entity` — The entity that was validated

## See Also

[`EntityRuleResult`](EntityRuleResult.md) · [`EntityValidationIssue`](EntityValidationIssue.md) · [`EntityValidationRule`](EntityValidationRule.md) · [`EntityValidator`](EntityValidator.md) · [`EntityValidatorConfig`](EntityValidatorConfig.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/EntityValidator.ts#L65`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/EntityValidator.ts#L65)

<!-- END GENERATED -->
