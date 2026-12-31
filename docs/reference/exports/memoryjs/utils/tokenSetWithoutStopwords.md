[MemoryJS Reference](../../index.md) / [utils](index.md) / tokenSetWithoutStopwords

# tokenSetWithoutStopwords

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/textSimilarity.ts:81`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/textSimilarity.ts#L81)

**Usage**

```ts
tokenSetWithoutStopwords(text, stopwords, minLength)
```

Lowercase the text, split on runs of non-ASCII-alphanumeric characters, and return the set of tokens that are at least `minLength` characters long and not in `stopwords`.

## Import

```ts
import { tokenSetWithoutStopwords } from '@danielsimonjr/memoryjs';
```

## Details

- The text is lowercased here, so passing already-normalised (lowercase) text is idempotent; callers that previously tokenised raw text without lowercasing get a different result for mixed-case input.
- **Param:** text - Input text (lowercased internally)
- **Param:** stopwords - Tokens to exclude
- **Param:** minLength - Minimum token length to keep
- **Returns:** Set of lowercase ASCII-alphanumeric tokens

## TypeScript Signatures

```ts
function tokenSetWithoutStopwords(text: string, stopwords: ReadonlySet<string>, minLength: number): Set<string>
```

## See Also

[`buildTFVector`](buildTFVector.md) · [`calculateTextSimilarity`](calculateTextSimilarity.md) · [`cosineSimilarity`](cosineSimilarity.md) · [`ENGLISH_STOPWORDS_SMALL`](ENGLISH_STOPWORDS_SMALL.md) · [`textCosineSimilarity`](textCosineSimilarity.md) · [`textTokenize`](textTokenize.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/textSimilarity.ts#L81`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/textSimilarity.ts#L81)

<!-- END GENERATED -->
