[MemoryJS Reference](../../index.md) / [search](index.md) / SearchSuggestions

# SearchSuggestions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/SearchSuggestions.ts:46`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/SearchSuggestions.ts#L46)

**Usage**

```ts
new SearchSuggestions(storage)
```

Generates "did you mean?" suggestions and auto-corrects queries against a vocabulary built from the graph.

## Import

```ts
import { SearchSuggestions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class SearchSuggestions
new SearchSuggestions(storage: GraphStorage): SearchSuggestions
```

## Public Members

<a id="member-getsearchsuggestions"></a>
- `getSearchSuggestions(query: string, maxSuggestions?: number): Promise<string[]>` — Get suggestions for a query using Levenshtein distance similarity.
<a id="member-getvocabulary"></a>
- `getVocabulary(): Promise<Set<string>>` — Build (or read from cache) the vocabulary. Returns a Set of lowercased tokens drawn from:   - entity names   - entity types   - observation tokens (split on non-word characters)  Tokens shorter than 3 characters are skipped — they produce too many false-positive corrections to be useful.
<a id="member-invalidatevocabulary"></a>
- `invalidateVocabulary(): void` — Drop the cached vocabulary so the next call to `getVocabulary()` / `correctQuery()` rebuilds it from the current graph. Cheap — just nulls the field.
<a id="member-attachinvalidator"></a>
- `attachInvalidator(events: GraphEventEmitter): () => void` — Wire automatic invalidation to a `GraphEventEmitter`. After this is attached, the vocabulary cache is dropped on every entity create/update/delete event. Returns an unsubscribe function; subsequent calls replace the previous subscription.
<a id="member-detachinvalidator"></a>
- `detachInvalidator(): void` — Unsubscribe from any attached `GraphEventEmitter`.
<a id="member-correctquery"></a>
- `correctQuery(query: string, options?: CorrectQueryOptions): Promise<CorrectedQuery>` — Auto-correct each whitespace-separated term in `query` against the vocabulary using Levenshtein distance. Returns the original string, a per-term audit, the corrected string, and a `hadCorrection` flag so callers can decide whether to surface the correction to the user.  The correction is conservative by default:   - terms < 4 chars are skipped (too noisy)   - exact matches are preserved verbatim   - only substitutes when there is a unique closest match within     `maxDistance` (default 2)  Designed to run *before* search execution — pass `result.corrected` to the actual search method.

## See Also

[`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md) · [`BloomPreScreenerOptions`](BloomPreScreenerOptions.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/SearchSuggestions.ts#L46`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/SearchSuggestions.ts#L46)

<!-- END GENERATED -->
