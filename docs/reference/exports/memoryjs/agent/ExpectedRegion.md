[MemoryJS Reference](../../index.md) / [agent](index.md) / ExpectedRegion

# ExpectedRegion

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/bootstrap/BoundaryRecorder.ts:41`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/BoundaryRecorder.ts#L41)

**Usage**

```ts
type ExpectedRegion
```

A region expected in the corpus: a bare name (present when any source exists) or a name with the number of sources it should contain (partial below that count).

## Import

```ts
import type { ExpectedRegion } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type ExpectedRegion = string | { region: string; expected: number };
```

## See Also

[`BoundaryRecorder`](BoundaryRecorder.md) · [`BoundaryRecorderDeps`](BoundaryRecorderDeps.md) · [`coverageEntityName`](coverageEntityName.md) · [`DEFAULT_COVERAGE_BUDGET_TOKENS`](DEFAULT_COVERAGE_BUDGET_TOKENS.md) · [`RecordCoverageInput`](RecordCoverageInput.md) · [`summarizeCoverage`](summarizeCoverage.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/BoundaryRecorder.ts#L41`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/BoundaryRecorder.ts#L41)

<!-- END GENERATED -->
