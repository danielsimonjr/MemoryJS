[MemoryJS Reference](../../index.md) / [core](index.md) / TransactionResult

# TransactionResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/core/TransactionManager.ts:83`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/TransactionManager.ts#L83)

**Usage**

```ts
interface TransactionResult
```

Outcome of {@link TransactionManager.commit}.

## Import

```ts
import type { TransactionResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface TransactionResult
```

## Public Members

<a id="member-success"></a>
- `success: boolean` — *Unverified: no doc comment*
<a id="member-operationsexecuted"></a>
- `operationsExecuted: number` — *Unverified: no doc comment*
<a id="member-error"></a>
- `error?: string` — *Unverified: no doc comment*
<a id="member-rollbackbackup"></a>
- `rollbackBackup?: string` — *Unverified: no doc comment*

## See Also

[`BatchTransaction`](BatchTransaction.md) · [`OperationType`](OperationType.md) · [`TransactionManager`](TransactionManager.md) · [`TransactionManagerOptions`](TransactionManagerOptions.md) · [`TransactionOperation`](TransactionOperation.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/TransactionManager.ts#L83`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/TransactionManager.ts#L83)

<!-- END GENERATED -->
