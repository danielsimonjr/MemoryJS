[MemoryJS Reference](../../index.md) / [adapters](index.md) / ParsePaginationOptions

# ParsePaginationOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/adapters/pagination.ts:22`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/adapters/pagination.ts#L22)

**Usage**

```ts
interface ParsePaginationOptions
```

Limits that `parsePaginationParams` applies to parsed query parameters.

## Import

```ts
import type { ParsePaginationOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ParsePaginationOptions
```

## Public Members

<a id="member-maxlimit"></a>
- `maxLimit?: number` — Cap on `limit`. Default 200.
<a id="member-defaultlimit"></a>
- `defaultLimit?: number` — Default `limit` when none supplied. Default 50.

## See Also

[`paginate`](paginate.md) · [`PaginatedResult`](PaginatedResult.md) · [`PaginationParams`](PaginationParams.md) · [`parsePaginationParams`](parsePaginationParams.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/pagination.ts#L22`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/adapters/pagination.ts#L22)

<!-- END GENERATED -->
