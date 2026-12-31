[MemoryJS Reference](../../index.md) / [agent](index.md) / normalizeText

# normalizeText

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/evaluation/DeterministicJudge.ts:50`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/DeterministicJudge.ts#L50)

**Usage**

```ts
normalizeText(text)
```

Normalize text for comparison: NFKD with combining marks removed (`café` → `cafe`), periods inside dotted initialisms removed (`U.S.A.` → `usa`), lowercase, other punctuation replaced by spaces, whitespace collapsed and trimmed.

## Import

```ts
import { normalizeText } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** text - Input text
- **Returns:** Normalized text

## TypeScript Signatures

```ts
function normalizeText(text: string): string
```

## See Also

[`DeterministicJudge`](DeterministicJudge.md) · [`extractFirstNumber`](extractFirstNumber.md) · [`extractSet`](extractSet.md) · [`judgeCriterion`](judgeCriterion.md) · [`RubricJudge`](RubricJudge.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/evaluation/DeterministicJudge.ts#L50`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/DeterministicJudge.ts#L50)

<!-- END GENERATED -->
