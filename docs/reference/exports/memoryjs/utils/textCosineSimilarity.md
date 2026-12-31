[MemoryJS Reference](../../index.md) / [utils](index.md) / textCosineSimilarity

# textCosineSimilarity

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/textSimilarity.ts:162`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/textSimilarity.ts#L162)

**Usage**

```ts
textCosineSimilarity(vec1, vec2)
```

Calculate cosine similarity between two numeric vectors.

## Import

```ts
import { textCosineSimilarity } from '@danielsimonjr/memoryjs';
```

## Details

- Canonical implementation shared by the text-similarity utilities and the vector stores (`src/search/VectorStore.ts` re-exports this same binding). Throws when the vectors have different lengths.
- **Param:** vec1 - First vector
- **Param:** vec2 - Second vector
- **Returns:** Cosine similarity score (-1 to 1; 0-1 for non-negative vectors)

## TypeScript Signatures

```ts
function textCosineSimilarity(vec1: number[], vec2: number[]): number
```

## See Also

[`buildTFVector`](buildTFVector.md) · [`calculateTextSimilarity`](calculateTextSimilarity.md) · [`cosineSimilarity`](cosineSimilarity.md) · [`ENGLISH_STOPWORDS_SMALL`](ENGLISH_STOPWORDS_SMALL.md) · [`textTokenize`](textTokenize.md) · [`tokenizeStripped`](tokenizeStripped.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/textSimilarity.ts#L162`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/textSimilarity.ts#L162)

<!-- END GENERATED -->
