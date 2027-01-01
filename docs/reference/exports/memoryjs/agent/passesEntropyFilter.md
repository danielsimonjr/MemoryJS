[MemoryJS Reference](../../index.md) / [agent](index.md) / passesEntropyFilter

# passesEntropyFilter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/EntropyFilter.ts:91`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/EntropyFilter.ts#L91)

**Usage**

```ts
passesEntropyFilter(text, minEntropy?, minLength?)
```

Returns true if the content has sufficient information entropy to be worth storing.

## Import

```ts
import { passesEntropyFilter } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** text - Text to evaluate
- **Param:** minEntropy - Minimum entropy threshold in bits (default: 1.5)
- **Param:** minLength - Minimum length before entropy is checked (default: 10)
- **Returns:** True if the text passes the entropy threshold

### TypeScript signatures

```ts
function passesEntropyFilter(text: string, minEntropy?: number, minLength?: number): boolean
```

## Examples

**In[1]:=**
```ts
passesEntropyFilter('hello world', 1.5); // true
passesEntropyFilter('aaaaaaaaaa', 1.5);  // false
passesEntropyFilter('hi', 1.5);          // true  (too short to check)
```
*Not executed during generation.*

## See Also

[`computeEntropy`](computeEntropy.md) · [`EntropyFilterConfig`](EntropyFilterConfig.md) · [`EntropyFilterStage`](EntropyFilterStage.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/EntropyFilter.ts#L91`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/EntropyFilter.ts#L91)

<!-- END GENERATED -->
