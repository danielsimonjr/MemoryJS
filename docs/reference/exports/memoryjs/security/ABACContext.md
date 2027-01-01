[MemoryJS Reference](../../index.md) / [security](index.md) / ABACContext

# ABACContext

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/security/ABACPolicy.ts:46`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/security/ABACPolicy.ts#L46)

**Usage**

```ts
interface ABACContext
```

All evaluation context flattened into one object.

## Import

```ts
import type { ABACContext } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ABACContext
```

## Public Members

<a id="member-subject"></a>
- `subject: Record<string, unknown>` — *Unverified: no doc comment*
<a id="member-resource"></a>
- `resource: Record<string, unknown>` — *Unverified: no doc comment*
<a id="member-action"></a>
- `action: string` — *Unverified: no doc comment*
<a id="member-environment"></a>
- `environment?: Record<string, unknown>` — *Unverified: no doc comment*

## See Also

[`ABACCondition`](ABACCondition.md) · [`ABACDecision`](ABACDecision.md) · [`ABACEffect`](ABACEffect.md) · [`ABACOp`](ABACOp.md) · [`ABACPolicy`](ABACPolicy.md) · [`ABACRule`](ABACRule.md)

## Reference

- [Public API index](../../../API.md)
- [security category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/security/ABACPolicy.ts#L46`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/security/ABACPolicy.ts#L46)

<!-- END GENERATED -->
