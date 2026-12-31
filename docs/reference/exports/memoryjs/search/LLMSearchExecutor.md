[MemoryJS Reference](../../index.md) / [search](index.md) / LLMSearchExecutor

# LLMSearchExecutor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/LLMSearchExecutor.ts:38`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/LLMSearchExecutor.ts#L38)

**Usage**

```ts
new LLMSearchExecutor(searchManager, options)
```

Runs a StructuredQuery: date range, ranked keyword search with a basic-search fallback, then post-filters.

## Import

```ts
import { LLMSearchExecutor } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class LLMSearchExecutor
new LLMSearchExecutor(searchManager: SearchManager, options?: LLMSearchExecutorOptions): LLMSearchExecutor
```

## Public Members

<a id="member-execute"></a>
- `execute(query: StructuredQuery): Promise<Entity[]>` — Returns the matching entities, or with `explain: true` the entities annotated with evidence paths.

## See Also

[`ExecutorGraphSource`](ExecutorGraphSource.md) · [`ExplainedEntityResult`](ExplainedEntityResult.md) · [`LLMExecuteOptions`](LLMExecuteOptions.md) · [`LLMSearchExecutorOptions`](LLMSearchExecutorOptions.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/LLMSearchExecutor.ts#L38`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/LLMSearchExecutor.ts#L38)

<!-- END GENERATED -->
