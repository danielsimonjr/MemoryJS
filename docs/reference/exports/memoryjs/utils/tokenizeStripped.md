[MemoryJS Reference](../../index.md) / [utils](index.md) / tokenizeStripped

# tokenizeStripped

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/textSimilarity.ts:19`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/textSimilarity.ts#L19)

**Usage**

```ts
tokenizeStripped(text)
```

Tokenize text into lowercase alphanumeric words, STRIPPING punctuation in place (e.g. 'foo-bar' -> 'foobar'). Distinct from `utils/searchAlgorithms.tokenize`, which substitutes punctuation with spaces ('foo-bar' -> ['foo', 'bar']) and keeps the `tokenize` name.

## Import

```ts
import { tokenizeStripped } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** text - Input text to tokenize
- **Returns:** Array of lowercase tokens

### TypeScript signatures

```ts
function tokenizeStripped(text: string): string[]
```

## See Also

[`buildTFVector`](buildTFVector.md) · [`calculateTextSimilarity`](calculateTextSimilarity.md) · [`cosineSimilarity`](cosineSimilarity.md) · [`ENGLISH_STOPWORDS_SMALL`](ENGLISH_STOPWORDS_SMALL.md) · [`textCosineSimilarity`](textCosineSimilarity.md) · [`textTokenize`](textTokenize.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/textSimilarity.ts#L19`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/textSimilarity.ts#L19)

<!-- END GENERATED -->
