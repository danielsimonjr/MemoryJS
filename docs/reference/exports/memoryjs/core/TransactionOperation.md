[MemoryJS Reference](../../index.md) / [core](index.md) / TransactionOperation

# TransactionOperation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/core/TransactionManager.ts:35`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/TransactionManager.ts#L35)

**Usage**

```ts
type TransactionOperation
```

One staged operation in a TransactionManager transaction.

## Import

```ts
import type { TransactionOperation } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type TransactionOperation =
  | {
      type: OperationType.CREATE_ENTITY;
      data: Omit<Entity, 'createdAt' | 'lastModified'>;
    }
  | {
      type: OperationType.UPDATE_ENTITY;
      data: { name: string; updates: Partial<Entity> };
    }
  | {
      type: OperationType.DELETE_ENTITY;
      data: { name: string };
    }
  | {
      type: OperationType.CREATE_RELATION;
      data: Omit<Relation, 'createdAt' | 'lastModified'>;
    }
  | {
      type: OperationType.DELETE_RELATION;
      data: { from: string; to: string; relationType: string };
    };
```

## See Also

[`BatchTransaction`](BatchTransaction.md) · [`OperationType`](OperationType.md) · [`TransactionManager`](TransactionManager.md) · [`TransactionManagerOptions`](TransactionManagerOptions.md) · [`TransactionResult`](TransactionResult.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/TransactionManager.ts#L35`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/TransactionManager.ts#L35)

<!-- END GENERATED -->
