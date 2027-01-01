[MemoryJS Reference](../../index.md) / [security](index.md) / ABACOp

# ABACOp

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/security/ABACPolicy.ts:54`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/security/ABACPolicy.ts#L54)

**Usage**

```ts
type ABACOp
```

Comparison operators understood by rule conditions.

## Import

```ts
import type { ABACOp } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type ABACOp =
  | 'eq'
  | 'neq'
  | 'in'
  | 'not-in'
  | 'contains'
  | 'starts-with'
  | 'lt'
  | 'lte'
  | 'gt'
  | 'gte'
  | 'present'
  | 'absent';
```

## See Also

[`ABACCondition`](ABACCondition.md) · [`ABACContext`](ABACContext.md) · [`ABACDecision`](ABACDecision.md) · [`ABACEffect`](ABACEffect.md) · [`ABACPolicy`](ABACPolicy.md) · [`ABACRule`](ABACRule.md)

## Reference

- [Public API index](../../../API.md)
- [security category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/security/ABACPolicy.ts#L54`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/security/ABACPolicy.ts#L54)

<!-- END GENERATED -->
