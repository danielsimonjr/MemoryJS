[MemoryJS Reference](../../index.md) / [agent](index.md) / GuardedEditError

# GuardedEditError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/GuardedComponentEdit.ts:59`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/GuardedComponentEdit.ts#L59)

**Usage**

```ts
new GuardedEditError(code, message)
```

Thrown when a guarded edit is rejected before or during commit.

## Import

```ts
import { GuardedEditError } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class GuardedEditError
new GuardedEditError(code: GuardedEditErrorCode, message: string): GuardedEditError
```

## Public Members

<a id="member-code"></a>
- `readonly code: GuardedEditErrorCode` — *Unverified: no doc comment*
<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-stack"></a>
- `stack?: string` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: unknown` — *Unverified: no doc comment*

## See Also

[`applyGuardedEdit`](applyGuardedEdit.md) · [`GuardedChange`](GuardedChange.md) · [`GuardedEditContext`](GuardedEditContext.md) · [`GuardedEditErrorCode`](GuardedEditErrorCode.md) · [`GuardedEditResult`](GuardedEditResult.md) · [`GuardedScalarField`](GuardedScalarField.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/GuardedComponentEdit.ts#L59`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/GuardedComponentEdit.ts#L59)

<!-- END GENERATED -->
