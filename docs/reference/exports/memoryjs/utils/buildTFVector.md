[MemoryJS Reference](../../index.md) / [utils](index.md) / buildTFVector

# buildTFVector

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/textSimilarity.ts:111`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/textSimilarity.ts#L111)

**Usage**

```ts
buildTFVector(tokens, vocab)
```

Build a term frequency vector from tokens.

## Import

```ts
import { buildTFVector } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** tokens - Array of tokens
- **Param:** vocab - Vocabulary set to build the vector against
- **Returns:** Array of term frequencies aligned with vocab ordering

### TypeScript signatures

```ts
function buildTFVector(tokens: string[], vocab: Set<string>): number[]
```

## See Also

[`calculateTextSimilarity`](calculateTextSimilarity.md) · [`cosineSimilarity`](cosineSimilarity.md) · [`ENGLISH_STOPWORDS_SMALL`](ENGLISH_STOPWORDS_SMALL.md) · [`textCosineSimilarity`](textCosineSimilarity.md) · [`textTokenize`](textTokenize.md) · [`tokenizeStripped`](tokenizeStripped.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/textSimilarity.ts#L111`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/textSimilarity.ts#L111)

<!-- END GENERATED -->
