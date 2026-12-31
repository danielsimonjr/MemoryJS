[MemoryJS Reference](../../index.md) / [agent](index.md) / GuardedEditResult

# GuardedEditResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/GuardedComponentEdit.ts:121`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/GuardedComponentEdit.ts#L121)

**Usage**

```ts
type GuardedEditResult
```

Result of a successful guarded edit.

## Import

```ts
import type { GuardedEditResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type GuardedEditResult =
  | { kind: 'entity'; entity: Entity; previousName: string }
  | { kind: 'pg-revision'; revision: PGSnapshot; parentRevisionId: string };
```

## See Also

[`applyGuardedEdit`](applyGuardedEdit.md) · [`GuardedChange`](GuardedChange.md) · [`GuardedEditContext`](GuardedEditContext.md) · [`GuardedEditError`](GuardedEditError.md) · [`GuardedEditErrorCode`](GuardedEditErrorCode.md) · [`GuardedScalarField`](GuardedScalarField.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/GuardedComponentEdit.ts#L121`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/GuardedComponentEdit.ts#L121)

<!-- END GENERATED -->
