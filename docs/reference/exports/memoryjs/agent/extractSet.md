[MemoryJS Reference](../../index.md) / [agent](index.md) / extractSet

# extractSet

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/evaluation/DeterministicJudge.ts:96`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/evaluation/DeterministicJudge.ts#L96)

**Usage**

```ts
extractSet(text)
```

Extract a set of normalized list items from text. Items are separated by semicolons, newlines, or the word "and"; commas also separate items unless the text contains a semicolon or newline. Leading list markers are removed.

## Import

```ts
import { extractSet } from '@danielsimonjr/memoryjs';
```

## Details

- So an expected array member that contains a comma (`Washington, D.C.`) cannot match an answer that lists items with commas; it matches when the answer separates items with semicolons or newlines.
- **Param:** text - Input text
- **Returns:** Set of normalized, non-empty items (duplicates collapsed)

### TypeScript signatures

```ts
function extractSet(text: string): Set<string>
```

## See Also

[`DeterministicJudge`](DeterministicJudge.md) · [`extractFirstNumber`](extractFirstNumber.md) · [`judgeCriterion`](judgeCriterion.md) · [`normalizeText`](normalizeText.md) · [`RubricJudge`](RubricJudge.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/evaluation/DeterministicJudge.ts#L96`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/evaluation/DeterministicJudge.ts#L96)

<!-- END GENERATED -->
