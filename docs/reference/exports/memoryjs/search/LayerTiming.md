[MemoryJS Reference](../../index.md) / [search](index.md) / LayerTiming

# LayerTiming

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/ParallelSearchExecutor.ts:15`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/ParallelSearchExecutor.ts#L15)

**Usage**

```ts
interface LayerTiming
```

Timing and outcome of one search layer.

## Import

```ts
import type { LayerTiming } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface LayerTiming
```

## Public Members

<a id="member-layer"></a>
- `layer: "lexical" | "semantic" | "symbolic"` — *Unverified: no doc comment*
<a id="member-starttime"></a>
- `startTime: number` — *Unverified: no doc comment*
<a id="member-endtime"></a>
- `endTime: number` — *Unverified: no doc comment*
<a id="member-durationms"></a>
- `durationMs: number` — *Unverified: no doc comment*
<a id="member-success"></a>
- `success: boolean` — *Unverified: no doc comment*
<a id="member-error"></a>
- `error?: string` — *Unverified: no doc comment*
<a id="member-resultcount"></a>
- `resultCount: number` — *Unverified: no doc comment*

## See Also

[`ParallelSearchExecutor`](ParallelSearchExecutor.md) · [`ParallelSearchOptions`](ParallelSearchOptions.md) · [`ParallelSearchResult`](ParallelSearchResult.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/ParallelSearchExecutor.ts#L15`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/ParallelSearchExecutor.ts#L15)

<!-- END GENERATED -->
