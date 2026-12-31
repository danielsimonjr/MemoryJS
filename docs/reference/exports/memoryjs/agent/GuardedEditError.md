[MemoryJS Reference](../../index.md) / [agent](index.md) / GuardedEditError

# GuardedEditError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/GuardedComponentEdit.ts:59`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/GuardedComponentEdit.ts#L59)

**Usage**

```ts
new GuardedEditError(code, message)
```

Thrown when a guarded edit is rejected before or during commit.

## Import

```ts
import { GuardedEditError } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class GuardedEditError
new GuardedEditError(code: GuardedEditErrorCode, message: string): GuardedEditError
```

## Public Members

<a id="member-code"></a>
- `readonly code: GuardedEditErrorCode` — *Unverified: no doc comment*

## See Also

[`applyGuardedEdit`](applyGuardedEdit.md) · [`GuardedChange`](GuardedChange.md) · [`GuardedEditContext`](GuardedEditContext.md) · [`GuardedEditErrorCode`](GuardedEditErrorCode.md) · [`GuardedEditResult`](GuardedEditResult.md) · [`GuardedScalarField`](GuardedScalarField.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/GuardedComponentEdit.ts#L59`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/GuardedComponentEdit.ts#L59)

<!-- END GENERATED -->
