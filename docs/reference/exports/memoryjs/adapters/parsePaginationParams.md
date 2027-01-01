[MemoryJS Reference](../../index.md) / [adapters](index.md) / parsePaginationParams

# parsePaginationParams

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/adapters/pagination.ts:46`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/pagination.ts#L46)

**Usage**

```ts
parsePaginationParams(query, options?)
```

Parse `limit` and `offset` from a query-params record. Garbage input falls back to defaults silently — REST clients shouldn't get a 400 for a stray query value. Negative / non-finite numbers are treated as garbage.

## Import

```ts
import { parsePaginationParams } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function parsePaginationParams(query: Record<string, string | undefined>, options?: ParsePaginationOptions): PaginationParams
```

## See Also

[`paginate`](paginate.md) · [`PaginatedResult`](PaginatedResult.md) · [`PaginationParams`](PaginationParams.md) · [`ParsePaginationOptions`](ParsePaginationOptions.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/pagination.ts#L46`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/pagination.ts#L46)

<!-- END GENERATED -->
