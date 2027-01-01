[MemoryJS Reference](../../index.md) / [utils](index.md) / EntityValidationIssue

# EntityValidationIssue

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/EntityValidator.ts:47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/EntityValidator.ts#L47)

**Usage**

```ts
interface EntityValidationIssue
```

A validation issue found during entity validation. Named distinctly from ValidationIssue in types.ts (which is for graph validation).

## Import

```ts
import type { EntityValidationIssue } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface EntityValidationIssue
```

## Public Members

<a id="member-field"></a>
- `field: string` — Field that failed validation
<a id="member-message"></a>
- `message: string` — Error/warning message
<a id="member-severity"></a>
- `severity: "error" | "warning"` — Severity level
<a id="member-value"></a>
- `value?: unknown` — Current value of the field
<a id="member-rule"></a>
- `rule?: string` — Name of the rule that failed
<a id="member-suggestion"></a>
- `suggestion?: string` — Suggestion for fixing the issue

## See Also

[`EntityRuleResult`](EntityRuleResult.md) · [`EntityValidationResult`](EntityValidationResult.md) · [`EntityValidationRule`](EntityValidationRule.md) · [`EntityValidator`](EntityValidator.md) · [`EntityValidatorConfig`](EntityValidatorConfig.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/EntityValidator.ts#L47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/EntityValidator.ts#L47)

<!-- END GENERATED -->
