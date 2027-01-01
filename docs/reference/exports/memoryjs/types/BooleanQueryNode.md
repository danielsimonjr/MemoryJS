[MemoryJS Reference](../../index.md) / [types](index.md) / BooleanQueryNode

# BooleanQueryNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/types.ts:574`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L574)

**Usage**

```ts
type BooleanQueryNode
```

Abstract Syntax Tree node types for boolean search queries.

## Import

```ts
import type { BooleanQueryNode } from '@danielsimonjr/memoryjs';
```

## Details

- Supports AND, OR, NOT operators and field-specific searches. Used by the boolean query parser to build and evaluate complex queries.

### TypeScript signatures

```ts
type BooleanQueryNode =
  | { type: 'AND'; children: BooleanQueryNode[] }
  | { type: 'OR'; children: BooleanQueryNode[] }
  | { type: 'NOT'; child: BooleanQueryNode }
  | { type: 'TERM'; field?: string; value: string };
```

## Examples

**In[1]:=**
```ts
// Query: "name:Alice AND (type:person OR observation:developer)"
const ast: BooleanQueryNode = {
  type: 'AND',
  children: [
    { type: 'TERM', field: 'name', value: 'alice' },
    {
      type: 'OR',
      children: [
        { type: 'TERM', field: 'type', value: 'person' },
        { type: 'TERM', field: 'observation', value: 'developer' }
      ]
    }
  ]
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L574`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L574)

<!-- END GENERATED -->
