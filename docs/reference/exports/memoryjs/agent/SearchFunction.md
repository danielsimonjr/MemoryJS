[MemoryJS Reference](../../index.md) / [agent](index.md) / SearchFunction

# SearchFunction

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/SessionQueryBuilder.ts:41`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/SessionQueryBuilder.ts#L41)

**Usage**

```ts
type SearchFunction
```

Search function type for flexibility in search implementation.

## Import

```ts
import type { SearchFunction } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type SearchFunction = (query: string) => Promise<Entity[] | SearchResult[]>;
```

## See Also

[`EntityWithContext`](EntityWithContext.md) · [`SessionQueryBuilder`](SessionQueryBuilder.md) · [`SessionSearchOptions`](SessionSearchOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/SessionQueryBuilder.ts#L41`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/SessionQueryBuilder.ts#L41)

<!-- END GENERATED -->
