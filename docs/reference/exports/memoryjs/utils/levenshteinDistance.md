[MemoryJS Reference](../../index.md) / [utils](index.md) / levenshteinDistance

# levenshteinDistance

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/searchAlgorithms.ts:120`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/searchAlgorithms.ts#L120)

**Usage**

```ts
levenshteinDistance(str1, str2, maxDistance?)
```

Calculate Levenshtein distance between two strings.

## Import

```ts
import { levenshteinDistance } from '@danielsimonjr/memoryjs';
```

## Details

- Returns the minimum number of single-character edits needed to change one word into another.
- **Algorithm**: Strips common prefix and suffix in O(k), fast-paths `maxDistance <= 1`, dispatches wide-band strings (`m >= 16`) to a single-/multi-word 64-bit Myers bit-vector WebAssembly kernel, and uses a tight Ukkonen banded single-row `Int32Array` DP (with WASM handoff for long surviving near-matches) for narrow cutoffs or fallback environments.
- **Param:** str1 - First string to compare
- **Param:** str2 - Second string to compare
- **Param:** maxDistance - Optional cutoff. Distances above it return maxDistance + 1. Restricts work to O(n * min(m, maxDistance + 1)) cells.
- **Returns:** Minimum number of edits, or the cutoff sentinel when exceeded

### TypeScript signatures

```ts
function levenshteinDistance(str1: string, str2: string, maxDistance?: number): number
```

## Examples

**In[1]:=**
```ts
levenshteinDistance("kitten", "sitting"); // Returns 3
levenshteinDistance("hello", "hello");    // Returns 0
levenshteinDistance("abc", "");           // Returns 3
```
*Not executed during generation.*

## See Also

[`calculateIDF`](calculateIDF.md) · [`calculateIDFFromTokenSets`](calculateIDFFromTokenSets.md) · [`calculateTF`](calculateTF.md) · [`calculateTFFromTokens`](calculateTFFromTokens.md) · [`calculateTFIDF`](calculateTFIDF.md) · [`tokenize`](tokenize.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/searchAlgorithms.ts#L120`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/searchAlgorithms.ts#L120)

<!-- END GENERATED -->
