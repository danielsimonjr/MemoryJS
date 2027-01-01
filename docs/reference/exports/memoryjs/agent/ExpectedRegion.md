[MemoryJS Reference](../../index.md) / [agent](index.md) / ExpectedRegion

# ExpectedRegion

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/bootstrap/BoundaryRecorder.ts:41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/BoundaryRecorder.ts#L41)

**Usage**

```ts
type ExpectedRegion
```

A region expected in the corpus: a bare name (present when any source exists) or a name with the number of sources it should contain (partial below that count).

## Import

```ts
import type { ExpectedRegion } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type ExpectedRegion = string | { region: string; expected: number };
```

## See Also

[`BoundaryRecorder`](BoundaryRecorder.md) · [`BoundaryRecorderDeps`](BoundaryRecorderDeps.md) · [`coverageEntityName`](coverageEntityName.md) · [`DEFAULT_COVERAGE_BUDGET_TOKENS`](DEFAULT_COVERAGE_BUDGET_TOKENS.md) · [`RecordCoverageInput`](RecordCoverageInput.md) · [`summarizeCoverage`](summarizeCoverage.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/BoundaryRecorder.ts#L41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/BoundaryRecorder.ts#L41)

<!-- END GENERATED -->
