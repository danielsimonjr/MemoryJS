[MemoryJS Reference](../../index.md) / [utils](index.md) / tokenize

# tokenize

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/searchAlgorithms.ts:373`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/searchAlgorithms.ts#L373)

**Usage**

```ts
tokenize(text)
```

Tokenize text into lowercase words.

## Import

```ts
import { tokenize } from '@danielsimonjr/memoryjs';
```

## Details

- Splits on whitespace and removes punctuation.
- **Param:** text - Text to tokenize
- **Returns:** Array of lowercase tokens

## TypeScript Signatures

```ts
function tokenize(text: string): string[]
```

## See Also

[`calculateIDF`](calculateIDF.md) · [`calculateIDFFromTokenSets`](calculateIDFFromTokenSets.md) · [`calculateTF`](calculateTF.md) · [`calculateTFFromTokens`](calculateTFFromTokens.md) · [`calculateTFIDF`](calculateTFIDF.md) · [`levenshteinDistance`](levenshteinDistance.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/searchAlgorithms.ts#L373`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/searchAlgorithms.ts#L373)

<!-- END GENERATED -->
