[MemoryJS Reference](../../index.md) / [utils](index.md) / EntityValidationRule

# EntityValidationRule

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/EntityValidator.ts:20`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/EntityValidator.ts#L20)

**Usage**

```ts
interface EntityValidationRule
```

A validation rule for entities.

## Import

```ts
import type { EntityValidationRule } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface EntityValidationRule
```

## Public Members

<a id="member-name"></a>
- `name: string` — Name of this rule for identification
<a id="member-field"></a>
- `field: string` — Field path to validate (e.g., 'name', 'observations.0')
<a id="member-validate"></a>
- `validate: (entity: Entity) => EntityRuleResult | Promise<EntityRuleResult>` — Validation function
<a id="member-message"></a>
- `message: string` — Error message if validation fails
<a id="member-severity"></a>
- `severity?: "error" | "warning"` — Severity level

## See Also

[`EntityRuleResult`](EntityRuleResult.md) · [`EntityValidationIssue`](EntityValidationIssue.md) · [`EntityValidationResult`](EntityValidationResult.md) · [`EntityValidator`](EntityValidator.md) · [`EntityValidatorConfig`](EntityValidatorConfig.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/EntityValidator.ts#L20`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/EntityValidator.ts#L20)

<!-- END GENERATED -->
