[MemoryJS Reference](../../index.md) / [security](index.md) / ABACCondition

# ABACCondition

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/security/ABACPolicy.ts:72`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/security/ABACPolicy.ts#L72)

**Usage**

```ts
interface ABACCondition
```

A single rule condition. `attribute` is a dotted path (e.g. `subject.clearance` or `resource.tags`) into the `ABACContext`.

## Import

```ts
import type { ABACCondition } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ABACCondition
```

## Public Members

<a id="member-attribute"></a>
- `attribute: string` — *Unverified: no doc comment*
<a id="member-op"></a>
- `op: ABACOp` — *Unverified: no doc comment*
<a id="member-value"></a>
- `value?: unknown` — Right-hand side. Required for most ops; ignored for `present`/`absent`.

## See Also

[`ABACContext`](ABACContext.md) · [`ABACDecision`](ABACDecision.md) · [`ABACEffect`](ABACEffect.md) · [`ABACOp`](ABACOp.md) · [`ABACPolicy`](ABACPolicy.md) · [`ABACRule`](ABACRule.md)

## Reference

- [Public API index](../../../API.md)
- [security category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/security/ABACPolicy.ts#L72`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/security/ABACPolicy.ts#L72)

<!-- END GENERATED -->
