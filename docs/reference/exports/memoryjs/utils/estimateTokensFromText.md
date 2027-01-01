[MemoryJS Reference](../../index.md) / [utils](index.md) / estimateTokensFromText

# estimateTokensFromText

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/tokenEstimate.ts:24`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/tokenEstimate.ts#L24)

**Usage**

```ts
estimateTokensFromText(text, multiplier)
```

Estimate the token count of a text as `ceil(wordCount * multiplier)`.

## Import

```ts
import { estimateTokensFromText } from '@danielsimonjr/memoryjs';
```

## Details

- Words are maximal runs of non-whitespace characters. Empty and whitespace-only text has zero words and therefore estimates to 0. The product is computed in floating point and then rounded up, so a multiplier such as 1.1 can add one token at exact boundaries (for example 3 words yields 4, because 3 * 1.1 is 3.3000000000000003).
- **Param:** text - Text to estimate
- **Param:** multiplier - Tokens per word (typically 1.3)
- **Returns:** Estimated token count (non-negative integer)

### TypeScript signatures

```ts
function estimateTokensFromText(text: string, multiplier: number): number
```

## See Also

[`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`addToSetBucket`](addToSetBucket.md) · [`addUniqueTags`](addUniqueTags.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/tokenEstimate.ts#L24`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/tokenEstimate.ts#L24)

<!-- END GENERATED -->
