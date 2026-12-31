[MemoryJS Reference](../../index.md) / [security](index.md) / ABACPolicy

# ABACPolicy

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/security/ABACPolicy.ts:137`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/security/ABACPolicy.ts#L137)

**Usage**

```ts
new ABACPolicy(rules?)
```

Attribute-based policy engine. Evaluates rules against an `ABACContext` and returns `permit` / `deny` / `not-applicable`.

## Import

```ts
import { ABACPolicy } from '@danielsimonjr/memoryjs';
```

## Details

- **Combining algorithm:** highest-priority matching rule wins; ties resolve to `deny` (deny-overrides). When no rule matches the action, returns `not-applicable` — the caller decides whether the default is allow-or-deny.

### TypeScript signatures

```ts
class ABACPolicy
new ABACPolicy(rules?: ABACRule[]): ABACPolicy
```

## Public Members

<a id="member-addrule"></a>
- `addRule(rule: ABACRule): void` — Register an additional rule at runtime.
<a id="member-listrules"></a>
- `listRules(): ReadonlyArray<Readonly<ABACRule>>` — Read-only view of the registered rules (for diagnostics).
<a id="member-evaluate"></a>
- `evaluate(context: ABACContext): ABACDecision` — Evaluate all matching rules against `context` using priority + deny-overrides.

## Examples

**In[1]:=**
```ts
const policy = new ABACPolicy([
  {
    id: 'admins-can-do-anything',
    effect: 'permit',
    action: '*',
    conditions: [{ attribute: 'subject.role', op: 'eq', value: 'admin' }],
    priority: 100,
  },
  {
    id: 'block-classified-during-business-hours',
    effect: 'deny',
    action: 'read',
    conditions: [
      { attribute: 'resource.classification', op: 'eq', value: 'classified' },
      { attribute: 'environment.hour', op: 'lt', value: 9 },
    ],
  },
]);
policy.evaluate({
  subject: { role: 'analyst' },
  resource: { classification: 'classified' },
  action: 'read',
  environment: { hour: 8 },
}); // 'deny'
```
*Not executed during generation.*

## See Also

[`ABACCondition`](ABACCondition.md) · [`ABACContext`](ABACContext.md) · [`ABACDecision`](ABACDecision.md) · [`ABACEffect`](ABACEffect.md) · [`ABACOp`](ABACOp.md) · [`ABACRule`](ABACRule.md)

## Reference

- [Public API index](../../../API.md)
- [security category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/security/ABACPolicy.ts#L137`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/security/ABACPolicy.ts#L137)

<!-- END GENERATED -->
