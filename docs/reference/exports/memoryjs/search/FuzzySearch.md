[MemoryJS Reference](../../index.md) / [search](index.md) / FuzzySearch

# FuzzySearch

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/FuzzySearch.ts:145`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/FuzzySearch.ts#L145)

**Usage**

```ts
new FuzzySearch(storage, options?)
```

Performs fuzzy search with configurable similarity threshold.

## Import

```ts
import { FuzzySearch } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class FuzzySearch
new FuzzySearch(storage: GraphStorage, options?: FuzzySearchOptions): FuzzySearch
```

## Public Members

<a id="member-static-resolveworkerpath"></a>
- `static resolveWorkerPath(moduleUrl: string, currentDir: string): string | null` — Resolve the Levenshtein worker path across all build layouts. Extension preference follows the caller's own module extension (a `.cjs` bundle prefers the CJS worker, otherwise the ESM `.js` worker) so the spawned worker matches the host's module system; the other extension is still tried as a fallback. Returns the first existing candidate, or `null` when no worker binary is present (single-threaded fallback). Exposed (via a static method) so the resolution logic is unit-testable without constructing a full `FuzzySearch` against real storage.
<a id="member-name"></a>
- `readonly name: "search-fuzzy"` — *Unverified: no doc comment*
<a id="member-setngramindex"></a>
- `setNgramIndex(index: NGramIndex | null, threshold?: number): void` — Set (or replace) the index used in approximatePrefilter mode. The index should already be populated with the same documents that are stored in the backing `GraphStorage`. This heuristic is inactive unless approximatePrefilter is enabled. Setting null disables the heuristic.
<a id="member-setapproximateprefilter"></a>
- `setApproximatePrefilter(enabled: boolean): void` — Explicitly allow recall-losing n-gram/Bloom rejection (disabled by default).
<a id="member-getngramindex"></a>
- `getNgramIndex(): NGramIndex | null` — Feature 6: Return the currently attached NGramIndex (or null).
<a id="member-clearcache"></a>
- `clearCache(): void` — Phase 4 Sprint 3: Clear the fuzzy search cache.
<a id="member-currententries"></a>
- `currentEntries(): number` — Result entry count for cache-pressure coordination.
<a id="member-evictto"></a>
- `evictTo(targetEntries: number): void` — Drop oldest cached results until at or below `targetEntries`.
<a id="member-setbloomprescreener"></a>
- `setBloomPreScreener(screener: BloomPreScreener | null): void` — Attach a `BloomPreScreener` for opt-in candidate pre-screening. Pass `null` to detach. The screener narrows the candidate set before the Levenshtein scan only in approximatePrefilter mode. Verification removes false positives, but cannot restore excluded matches.
<a id="member-hasbloomprescreener"></a>
- `hasBloomPreScreener(): boolean` — Whether a `BloomPreScreener` is currently attached.
<a id="member-fuzzysearch"></a>
- `fuzzySearch(query: string, threshold?: number, tags?: string[], minImportance?: number, maxImportance?: number, offset?: number, limit?: number, projectId?: string): Promise<KnowledgeGraph>` — Fuzzy search for entities with typo tolerance and pagination. Uses Levenshtein distance to calculate similarity between strings. Matches if similarity >= threshold (0.0 to 1.0). Phase 4 Sprint 3: Implements result caching for repeated queries.
<a id="member-shutdown"></a>
- `shutdown(): Promise<void>` — Phase 8: Shutdown the worker pool and clean up resources. Should be called when FuzzySearch is no longer needed.

## See Also

[`FuzzySearchOptions`](FuzzySearchOptions.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/FuzzySearch.ts#L145`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/FuzzySearch.ts#L145)

<!-- END GENERATED -->
