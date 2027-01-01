[MemoryJS Reference](../../index.md) / [search](index.md) / ParallelSearchOptions

# ParallelSearchOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/ParallelSearchExecutor.ts:37`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/ParallelSearchExecutor.ts#L37)

**Usage**

```ts
interface ParallelSearchOptions
```

Options of a parallel search; `signal` stops the wait on a layer, not the layer's own work.

## Import

```ts
import type { ParallelSearchOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ParallelSearchOptions
```

## Public Members

<a id="member-semantic"></a>
- `semantic?: { minSimilarity?: number; topK?: number; }` — *Unverified: no doc comment*
<a id="member-lexical"></a>
- `lexical?: { useStopwords?: boolean; useStemming?: boolean; }` — *Unverified: no doc comment*
<a id="member-symbolic"></a>
- `symbolic?: SymbolicFilters` — *Unverified: no doc comment*
<a id="member-limit"></a>
- `limit?: number` — *Unverified: no doc comment*
<a id="member-timeoutms"></a>
- `timeoutMs?: number` — *Unverified: no doc comment*
<a id="member-signal"></a>
- `signal?: AbortSignal` — *Unverified: no doc comment*

## See Also

[`LayerTiming`](LayerTiming.md) · [`ParallelSearchExecutor`](ParallelSearchExecutor.md) · [`ParallelSearchResult`](ParallelSearchResult.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/ParallelSearchExecutor.ts#L37`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/ParallelSearchExecutor.ts#L37)

<!-- END GENERATED -->
