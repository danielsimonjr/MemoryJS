[MemoryJS Reference](../../index.md) / [utils](index.md) / calculateTFIDF

# calculateTFIDF

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/searchAlgorithms.ts:353`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/searchAlgorithms.ts#L353)

**Usage**

```ts
calculateTFIDF(term, document, documents)
```

Calculate TF-IDF score for a term in a document.

## Import

```ts
import { calculateTFIDF } from '@danielsimonjr/memoryjs';
```

## Details

- TF-IDF = TF * IDF
- Higher scores indicate more important/relevant terms. The IDF part is calculateIDF, so a hole in documents counts in the total and never holds the term.
- **Param:** term - The search term
- **Param:** document - The document text
- **Param:** documents - Array of all documents
- **Returns:** TF-IDF score

### TypeScript signatures

```ts
function calculateTFIDF(term: string, document: string, documents: string[]): number
```

## See Also

[`calculateIDF`](calculateIDF.md) · [`calculateIDFFromTokenSets`](calculateIDFFromTokenSets.md) · [`calculateTF`](calculateTF.md) · [`calculateTFFromTokens`](calculateTFFromTokens.md) · [`levenshteinDistance`](levenshteinDistance.md) · [`tokenize`](tokenize.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/searchAlgorithms.ts#L353`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/searchAlgorithms.ts#L353)

<!-- END GENERATED -->
