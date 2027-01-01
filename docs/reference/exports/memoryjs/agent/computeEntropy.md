[MemoryJS Reference](../../index.md) / [agent](index.md) / computeEntropy

# computeEntropy

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/EntropyFilter.ts:58`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/EntropyFilter.ts#L58)

**Usage**

```ts
computeEntropy(text)
```

Compute Shannon entropy of a string in bits.

## Import

```ts
import { computeEntropy } from '@danielsimonjr/memoryjs';
```

## Details

- Entropy measures information density:
- 0 bits = single repeated character (e.g. "aaaaaaa")
- ~3.32 bits = uniformly distributed over 10 symbols
- ~4.7 bits = English prose (typical)
- **Param:** text - Input string to measure
- **Returns:** Entropy in bits (0 = constant, higher = more information)

### TypeScript signatures

```ts
function computeEntropy(text: string): number
```

## Examples

**In[1]:=**
```ts
computeEntropy('hello world'); // ~3.18
computeEntropy('aaaaaaaaaa'); // 0
computeEntropy('');           // 0
```
*Not executed during generation.*

## See Also

[`EntropyFilterConfig`](EntropyFilterConfig.md) · [`EntropyFilterStage`](EntropyFilterStage.md) · [`passesEntropyFilter`](passesEntropyFilter.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/EntropyFilter.ts#L58`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/EntropyFilter.ts#L58)

<!-- END GENERATED -->
