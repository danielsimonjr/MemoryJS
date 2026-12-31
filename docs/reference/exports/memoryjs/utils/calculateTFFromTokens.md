[MemoryJS Reference](../../index.md) / [utils](index.md) / calculateTFFromTokens

# calculateTFFromTokens

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/searchAlgorithms.ts:267`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/searchAlgorithms.ts#L267)

**Usage**

```ts
calculateTFFromTokens(term, tokens)
```

Calculate Term Frequency (TF) from pre-tokenized documents.

## Import

```ts
import { calculateTFFromTokens } from '@danielsimonjr/memoryjs';
```

## Details

- TF = (Number of times term appears in document) / (Total terms in document)
- **Optimized**: Avoids re-tokenizing the document text for each term.
- **Param:** term - The search term (should already be lowercase if possible)
- **Param:** tokens - Pre-tokenized lowercase tokens for the document
- **Returns:** Term frequency (0.0 to 1.0)

### TypeScript signatures

```ts
function calculateTFFromTokens(term: string, tokens: string[]): number
```

## See Also

[`calculateIDF`](calculateIDF.md) · [`calculateIDFFromTokenSets`](calculateIDFFromTokenSets.md) · [`calculateTF`](calculateTF.md) · [`calculateTFIDF`](calculateTFIDF.md) · [`levenshteinDistance`](levenshteinDistance.md) · [`tokenize`](tokenize.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/searchAlgorithms.ts#L267`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/searchAlgorithms.ts#L267)

<!-- END GENERATED -->
