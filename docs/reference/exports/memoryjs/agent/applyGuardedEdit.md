[MemoryJS Reference](../../index.md) / [agent](index.md) / applyGuardedEdit

# applyGuardedEdit

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/GuardedComponentEdit.ts:146`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/GuardedComponentEdit.ts#L146)

**Usage**

```ts
applyGuardedEdit(failureId, change, deps)
```

Apply one guarded edit linked to an open failure's blamed component.

## Import

```ts
import { applyGuardedEdit } from '@danielsimonjr/memoryjs';
```

## Details

- Does not call `FailureManager.markResolved` or any delete/archive API.

### TypeScript signatures

```ts
function applyGuardedEdit(failureId: string, change: GuardedChange, deps: GuardedEditContext): Promise<GuardedEditResult>
```

## See Also

[`GuardedChange`](GuardedChange.md) · [`GuardedEditContext`](GuardedEditContext.md) · [`GuardedEditError`](GuardedEditError.md) · [`GuardedEditErrorCode`](GuardedEditErrorCode.md) · [`GuardedEditResult`](GuardedEditResult.md) · [`GuardedScalarField`](GuardedScalarField.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/GuardedComponentEdit.ts#L146`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/GuardedComponentEdit.ts#L146)

<!-- END GENERATED -->
