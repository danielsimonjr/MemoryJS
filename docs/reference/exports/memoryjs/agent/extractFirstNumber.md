[MemoryJS Reference](../../index.md) / [agent](index.md) / extractFirstNumber

# extractFirstNumber

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/evaluation/DeterministicJudge.ts:74`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/DeterministicJudge.ts#L74)

**Usage**

```ts
extractFirstNumber(text)
```

Extract the first number in a text. Accepts thousands separators (`1,234.5`), a trailing unit (`12 km`), a sign, and a unicode minus. A sign attached to a word is not a sign (`COVID-19` → 19). The first number is taken literally: `1e3` → 1 and `3/4` → 3 (no exponent or fraction parsing).

## Import

```ts
import { extractFirstNumber } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** text - Input text
- **Returns:** The first finite number, or undefined when none is present

## TypeScript Signatures

```ts
function extractFirstNumber(text: string): number | undefined
```

## See Also

[`DeterministicJudge`](DeterministicJudge.md) · [`extractSet`](extractSet.md) · [`judgeCriterion`](judgeCriterion.md) · [`normalizeText`](normalizeText.md) · [`RubricJudge`](RubricJudge.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/evaluation/DeterministicJudge.ts#L74`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/DeterministicJudge.ts#L74)

<!-- END GENERATED -->
