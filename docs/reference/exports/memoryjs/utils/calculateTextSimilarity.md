[MemoryJS Reference](../../index.md) / [utils](index.md) / calculateTextSimilarity

# calculateTextSimilarity

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/textSimilarity.ts:183`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/textSimilarity.ts#L183)

**Usage**

```ts
calculateTextSimilarity(text1, text2)
```

Calculate text similarity between two strings using TF-IDF cosine similarity.

## Import

```ts
import { calculateTextSimilarity } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** text1 - First text
- **Param:** text2 - Second text
- **Returns:** Similarity score (0-1)

### TypeScript signatures

```ts
function calculateTextSimilarity(text1: string, text2: string): number
```

## See Also

[`buildTFVector`](buildTFVector.md) · [`cosineSimilarity`](cosineSimilarity.md) · [`ENGLISH_STOPWORDS_SMALL`](ENGLISH_STOPWORDS_SMALL.md) · [`textCosineSimilarity`](textCosineSimilarity.md) · [`textTokenize`](textTokenize.md) · [`tokenizeStripped`](tokenizeStripped.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/textSimilarity.ts#L183`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/textSimilarity.ts#L183)

<!-- END GENERATED -->
