[MemoryJS Reference](../../index.md) / [search](index.md) / ParallelSearchResult

# ParallelSearchResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/ParallelSearchExecutor.ts:26`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/ParallelSearchExecutor.ts#L26)

**Usage**

```ts
interface ParallelSearchResult
```

The results of all layers with their timings.

## Import

```ts
import type { ParallelSearchResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ParallelSearchResult
```

## Public Members

<a id="member-semanticresults"></a>
- `semanticResults: Map<string, number>` — *Unverified: no doc comment*
<a id="member-lexicalresults"></a>
- `lexicalResults: Map<string, number>` — *Unverified: no doc comment*
<a id="member-symbolicresults"></a>
- `symbolicResults: Map<string, number>` — *Unverified: no doc comment*
<a id="member-timings"></a>
- `timings: LayerTiming[]` — *Unverified: no doc comment*
<a id="member-totaltimems"></a>
- `totalTimeMs: number` — *Unverified: no doc comment*
<a id="member-allsucceeded"></a>
- `allSucceeded: boolean` — *Unverified: no doc comment*
<a id="member-failedlayers"></a>
- `failedLayers: string[]` — *Unverified: no doc comment*

## See Also

[`LayerTiming`](LayerTiming.md) · [`ParallelSearchExecutor`](ParallelSearchExecutor.md) · [`ParallelSearchOptions`](ParallelSearchOptions.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/ParallelSearchExecutor.ts#L26`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/ParallelSearchExecutor.ts#L26)

<!-- END GENERATED -->
