[MemoryJS Reference](../../index.md) / [utils](index.md) / calculateIDFFromTokenSets

# calculateIDFFromTokenSets

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/searchAlgorithms.ts:322`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/searchAlgorithms.ts#L322)

**Usage**

```ts
calculateIDFFromTokenSets(term, tokenSets)
```

Calculate Inverse Document Frequency (IDF) from pre-tokenized documents.

## Import

```ts
import { calculateIDFFromTokenSets } from '@danielsimonjr/memoryjs';
```

## Details

- IDF = log(Total documents / Documents containing term)
- **Optimized**: Avoids re-tokenizing documents for each term. Pre-tokenize documents once and convert to Sets for O(1) lookup per document.
- **Param:** term - The search term (should already be lowercase)
- **Param:** tokenSets - Array of Sets, each containing unique tokens for a document. The array must have no holes. A hole throws a TypeError.
- **Returns:** Inverse document frequency

### TypeScript signatures

```ts
function calculateIDFFromTokenSets(term: string, tokenSets: Set<string>[]): number
```

## Examples

**In[1]:=**
```ts
const docs = ["hello world", "hello there"];
const tokenSets = docs.map(d => new Set(tokenize(d)));
calculateIDFFromTokenSets("hello", tokenSets); // Low IDF (common term)
calculateIDFFromTokenSets("world", tokenSets); // Higher IDF (less common)
```
*Not executed during generation.*

## See Also

[`calculateIDF`](calculateIDF.md) · [`calculateTF`](calculateTF.md) · [`calculateTFFromTokens`](calculateTFFromTokens.md) · [`calculateTFIDF`](calculateTFIDF.md) · [`levenshteinDistance`](levenshteinDistance.md) · [`tokenize`](tokenize.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/searchAlgorithms.ts#L322`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/searchAlgorithms.ts#L322)

<!-- END GENERATED -->
