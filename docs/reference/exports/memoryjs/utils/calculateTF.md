[MemoryJS Reference](../../index.md) / [utils](index.md) / calculateTF

# calculateTF

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/searchAlgorithms.ts:246`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/searchAlgorithms.ts#L246)

**Usage**

```ts
calculateTF(term, document)
```

Calculate Term Frequency (TF) for a term in a document.

## Import

```ts
import { calculateTF } from '@danielsimonjr/memoryjs';
```

## Details

- TF = (Number of times term appears in document) / (Total terms in document)
- **Param:** term - The search term
- **Param:** document - The document text
- **Returns:** Term frequency (0.0 to 1.0)

### TypeScript signatures

```ts
function calculateTF(term: string, document: string): number
```

## See Also

[`calculateIDF`](calculateIDF.md) · [`calculateIDFFromTokenSets`](calculateIDFFromTokenSets.md) · [`calculateTFFromTokens`](calculateTFFromTokens.md) · [`calculateTFIDF`](calculateTFIDF.md) · [`levenshteinDistance`](levenshteinDistance.md) · [`tokenize`](tokenize.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/searchAlgorithms.ts#L246`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/searchAlgorithms.ts#L246)

<!-- END GENERATED -->
