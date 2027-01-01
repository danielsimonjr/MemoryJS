[MemoryJS Reference](../../index.md) / [adapters](index.md) / paginate

# paginate

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/adapters/pagination.ts:79`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/pagination.ts#L79)

**Usage**

```ts
paginate(items, params)
```

Slice `items` into a page. Reports `total` (full-source count) so clients can size their UI. Emits `nextCursor` only when more items remain after the current page.

## Import

```ts
import { paginate } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function paginate<T>(items: readonly T[], params: PaginationParams): PaginatedResult<T>
```

## See Also

[`PaginatedResult`](PaginatedResult.md) · [`PaginationParams`](PaginationParams.md) · [`ParsePaginationOptions`](ParsePaginationOptions.md) · [`parsePaginationParams`](parsePaginationParams.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/pagination.ts#L79`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/pagination.ts#L79)

<!-- END GENERATED -->
