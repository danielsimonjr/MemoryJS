[MemoryJS Reference](../../index.md) / [search](index.md) / NGramIndex

# NGramIndex

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/NGramIndex.ts:187`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/NGramIndex.ts#L187)

**Usage**

```ts
new NGramIndex(n)
```

In-memory n-gram index for approximate string matching.

## Import

```ts
import { NGramIndex } from '@danielsimonjr/memoryjs';
```

## Details

- Implements a trigram (default) index that maps n-grams to dense integer document-slot posting lists. Given a query string it computes the Jaccard similarity between the query n-gram set and each candidate's n-gram set, returning document IDs that meet or exceed the threshold.
- Performance characteristics: - `addDocument`: O(|text|) per document with zero string n-gram allocations   for Latin-1 text when `n <= 3` - `query`: O(Q + C) with flat typed-array intersection accumulation - `remove`: O(T) where T = unique n-grams in the removed document

## TypeScript Signatures

```ts
class NGramIndex
new NGramIndex(n?: number): NGramIndex
```

## Public Members

<a id="member-adddocument"></a>
- `addDocument(id: string, text: string): void` — Add a document to the index.  Tokenises `text` into n-grams and stores the mappings. If a document with the same `id` already exists it is replaced (remove + re-add).
<a id="member-query"></a>
- `query(text: string, threshold?: number): string[]` — Query the index for documents similar to `text`.  Computes Jaccard similarity between the query n-gram set and each candidate document's n-gram set. Only candidates that share at least one n-gram with the query are considered (others have Jaccard = 0).
<a id="member-remove"></a>
- `remove(id: string): void` — Remove a document from the index.  No-op if the document does not exist.
<a id="member-clear"></a>
- `clear(): void` — Clear all documents from the index.
<a id="member-stats"></a>
- `stats(): NGramIndexStats` — Return statistics about the current state of the index.
<a id="member-generatengrams"></a>
- `generateNgrams(text: string): string[]` — Generate all n-grams for `text` using a sliding window.  The text is lowercased and leading/trailing whitespace is trimmed before tokenisation. For strings shorter than `n` characters the entire (trimmed, lowercased) string is returned as a single n-gram so that short strings are still indexable.  The implementation is Unicode-aware: BMP strings slice directly without allocating a character array, while strings containing surrogate pairs slice along Unicode code-point boundaries so emoji and astral characters are handled accurately.

## Examples

**In[1]:=**
```ts
const idx = new NGramIndex(3);
idx.addDocument('doc1', 'hello world');
idx.addDocument('doc2', 'hello earth');

const hits = idx.query('hello world', 0.3); // ['doc1', 'doc2']
```
*Not executed during generation.*

## See Also

[`NGramIndexStats`](NGramIndexStats.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/NGramIndex.ts#L187`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/NGramIndex.ts#L187)

<!-- END GENERATED -->
