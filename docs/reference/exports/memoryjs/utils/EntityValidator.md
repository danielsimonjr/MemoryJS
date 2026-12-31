[MemoryJS Reference](../../index.md) / [utils](index.md) / EntityValidator

# EntityValidator

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/EntityValidator.ts:111`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/EntityValidator.ts#L111)

**Usage**

```ts
new EntityValidator(config?)
```

Validates entities against configurable rules.

## Import

```ts
import { EntityValidator } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class EntityValidator
new EntityValidator(config?: EntityValidatorConfig): EntityValidator
```

## Public Members

<a id="member-addrule"></a>
- `addRule(rule: EntityValidationRule): EntityValidator` — Add a validation rule.
<a id="member-addrules"></a>
- `addRules(rules: EntityValidationRule[]): EntityValidator` — Add multiple validation rules.
<a id="member-getrules"></a>
- `getRules(): EntityValidationRule[]` — Get all registered rules.
<a id="member-clearrules"></a>
- `clearRules(): EntityValidator` — Clear all rules.
<a id="member-validate"></a>
- `validate(entity: Entity): Promise<EntityValidationResult>` — Validate an entity against all rules.
<a id="member-validateall"></a>
- `validateAll(entities: Entity[]): Promise<Map<string, EntityValidationResult>>` — Validate multiple entities.
<a id="member-validatesync"></a>
- `validateSync(entity: Entity): EntityValidationResult` — Validate an entity synchronously (only works if all rules are sync).

## Examples

**In[1]:=**
```ts
import { EntityValidator, required, minLength, pattern } from './EntityValidator.js';

const validator = new EntityValidator({
  rules: [
    required('name'),
    minLength('name', 3),
    pattern('name', /^[a-zA-Z]/),
  ],
});

const result = await validator.validate(entity);
if (!result.isValid) {
  console.error(result.errors);
}
```
*Not executed during generation.*

## See Also

[`EntityRuleResult`](EntityRuleResult.md) · [`EntityValidationIssue`](EntityValidationIssue.md) · [`EntityValidationResult`](EntityValidationResult.md) · [`EntityValidationRule`](EntityValidationRule.md) · [`EntityValidatorConfig`](EntityValidatorConfig.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/EntityValidator.ts#L111`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/EntityValidator.ts#L111)

<!-- END GENERATED -->
