[MemoryJS Reference](../../index.md) / [security](index.md) / ABACRule

# ABACRule

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/security/ABACPolicy.ts:84`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/security/ABACPolicy.ts#L84)

**Usage**

```ts
interface ABACRule
```

An attribute-based access rule.

## Import

```ts
import type { ABACRule } from '@danielsimonjr/memoryjs';
```

## Details

- The rule permits or denies one action when all of its conditions match the context.

### TypeScript signatures

```ts
interface ABACRule
```

## Public Members

<a id="member-id"></a>
- `id: string` — *Unverified: no doc comment*
<a id="member-description"></a>
- `description?: string` — *Unverified: no doc comment*
<a id="member-effect"></a>
- `effect: ABACEffect` — *Unverified: no doc comment*
<a id="member-action"></a>
- `action: string` — Action this rule applies to (`*` matches everything).
<a id="member-conditions"></a>
- `conditions?: ABACCondition[]` — All conditions must match (logical AND).
<a id="member-priority"></a>
- `priority?: number` — Optional priority. Higher wins on conflict; default 0. Equal priority falls back to "deny beats permit" — the standard XACML combining algorithm.

## See Also

[`ABACCondition`](ABACCondition.md) · [`ABACContext`](ABACContext.md) · [`ABACDecision`](ABACDecision.md) · [`ABACEffect`](ABACEffect.md) · [`ABACOp`](ABACOp.md) · [`ABACPolicy`](ABACPolicy.md)

## Reference

- [Public API index](../../../API.md)
- [security category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/security/ABACPolicy.ts#L84`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/security/ABACPolicy.ts#L84)

<!-- END GENERATED -->
