[MemoryJS Reference](../../index.md) / [agent](index.md) / summarizeCoverage

# summarizeCoverage

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/bootstrap/BoundaryRecorder.ts:72`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/BoundaryRecorder.ts#L72)

**Usage**

```ts
summarizeCoverage(records, budgetTokens?)
```

One line per region, absent regions first, then partial, then present (alphabetical within a status). Lines beyond the token budget are dropped and counted in a final line.

## Import

```ts
import { summarizeCoverage } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** records - Coverage records.
- **Param:** budgetTokens - Token budget of the whole text.
- **Returns:** Markdown lines joined by newlines (empty when there are no records).

### TypeScript signatures

```ts
function summarizeCoverage(records: readonly CoverageRecord[], budgetTokens?: number): string
```

## See Also

[`BoundaryRecorder`](BoundaryRecorder.md) · [`BoundaryRecorderDeps`](BoundaryRecorderDeps.md) · [`coverageEntityName`](coverageEntityName.md) · [`DEFAULT_COVERAGE_BUDGET_TOKENS`](DEFAULT_COVERAGE_BUDGET_TOKENS.md) · [`ExpectedRegion`](ExpectedRegion.md) · [`RecordCoverageInput`](RecordCoverageInput.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/BoundaryRecorder.ts#L72`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/BoundaryRecorder.ts#L72)

<!-- END GENERATED -->
