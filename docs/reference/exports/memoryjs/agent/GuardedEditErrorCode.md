[MemoryJS Reference](../../index.md) / [agent](index.md) / GuardedEditErrorCode

# GuardedEditErrorCode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/GuardedComponentEdit.ts:44`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/GuardedComponentEdit.ts#L44)

**Usage**

```ts
type GuardedEditErrorCode
```

Error codes returned by applyGuardedEdit.

## Import

```ts
import type { GuardedEditErrorCode } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type GuardedEditErrorCode =
  | 'failure-not-found'
  | 'no-blamed-component'
  | 'component-not-found'
  | 'unbounded'
  | 'delete-shaped'
  | 'wrong-target'
  | 'empty-change'
  | 'name-collision'
  | 'task-not-found'
  | 'version-not-found'
  | 'illegal-transition'
  | 'conflict';
```

## See Also

[`applyGuardedEdit`](applyGuardedEdit.md) · [`GuardedChange`](GuardedChange.md) · [`GuardedEditContext`](GuardedEditContext.md) · [`GuardedEditError`](GuardedEditError.md) · [`GuardedEditResult`](GuardedEditResult.md) · [`GuardedScalarField`](GuardedScalarField.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/GuardedComponentEdit.ts#L44`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/GuardedComponentEdit.ts#L44)

<!-- END GENERATED -->
