[MemoryJS Reference](../../index.md) / [adapters](index.md) / paginate

# paginate

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/adapters/pagination.ts:79`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/adapters/pagination.ts#L79)

**Usage**

```ts
paginate(items, params)
```

Slice `items` into a page. Reports `total` (full-source count) so clients can size their UI. Emits `nextCursor` only when more items remain after the current page.

## Import

```ts
import { paginate } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function paginate<T>(items: readonly T[], params: PaginationParams): PaginatedResult<T>
```

## See Also

[`PaginatedResult`](PaginatedResult.md) · [`PaginationParams`](PaginationParams.md) · [`ParsePaginationOptions`](ParsePaginationOptions.md) · [`parsePaginationParams`](parsePaginationParams.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/pagination.ts#L79`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/adapters/pagination.ts#L79)

<!-- END GENERATED -->
