[MemoryJS Reference](../../index.md) / [utils](index.md) / tokenizeUnicodeToSet

# tokenizeUnicodeToSet

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/textSimilarity.ts:46`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/textSimilarity.ts#L46)

**Usage**

```ts
tokenizeUnicodeToSet(text)
```

Tokenize text into a set of lowercase Unicode words. Letters (`\p{L}`) and digits (`\p{N}`) are kept; every other character (punctuation, symbols) is replaced by a space, so 'naïve, café-30' yields {'naïve', 'café', '30'}.

## Import

```ts
import { tokenizeUnicodeToSet } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** text - Input text to tokenize
- **Returns:** Set of lowercase Unicode tokens (empty for empty or whitespace-only input)

### TypeScript signatures

```ts
function tokenizeUnicodeToSet(text: string): Set<string>
```

## See Also

[`buildTFVector`](buildTFVector.md) · [`calculateTextSimilarity`](calculateTextSimilarity.md) · [`cosineSimilarity`](cosineSimilarity.md) · [`ENGLISH_STOPWORDS_SMALL`](ENGLISH_STOPWORDS_SMALL.md) · [`textCosineSimilarity`](textCosineSimilarity.md) · [`textTokenize`](textTokenize.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/textSimilarity.ts#L46`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/textSimilarity.ts#L46)

<!-- END GENERATED -->
