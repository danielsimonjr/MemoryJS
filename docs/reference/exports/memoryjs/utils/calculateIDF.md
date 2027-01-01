[MemoryJS Reference](../../index.md) / [utils](index.md) / calculateIDF

# calculateIDF

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/searchAlgorithms.ts:288`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/searchAlgorithms.ts#L288)

**Usage**

```ts
calculateIDF(term, documents)
```

Calculate Inverse Document Frequency (IDF) for a term across documents.

## Import

```ts
import { calculateIDF } from '@danielsimonjr/memoryjs';
```

## Details

- IDF = log(Total documents / Documents containing term)
- Note: For bulk IDF calculation, prefer calculateIDFFromTokenSets which avoids re-tokenizing documents for each term.
- **Param:** term - The search term
- **Param:** documents - Array of document texts
- **Returns:** Inverse document frequency

### TypeScript signatures

```ts
function calculateIDF(term: string, documents: string[]): number
```

## See Also

[`calculateIDFFromTokenSets`](calculateIDFFromTokenSets.md) · [`calculateTF`](calculateTF.md) · [`calculateTFFromTokens`](calculateTFFromTokens.md) · [`calculateTFIDF`](calculateTFIDF.md) · [`levenshteinDistance`](levenshteinDistance.md) · [`tokenize`](tokenize.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/searchAlgorithms.ts#L288`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/searchAlgorithms.ts#L288)

<!-- END GENERATED -->
