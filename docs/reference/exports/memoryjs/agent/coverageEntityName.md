[MemoryJS Reference](../../index.md) / [agent](index.md) / coverageEntityName

# coverageEntityName

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/bootstrap/BoundaryRecorder.ts:60`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/BoundaryRecorder.ts#L60)

**Usage**

```ts
coverageEntityName(region)
```

Entity name of a region's coverage record (`coverage-<region-slug>`). Two distinct regions with the same slug are rejected by {@link BoundaryRecorder.record}.

## Import

```ts
import { coverageEntityName } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** region - Region name.
- **Returns:** Entity name.

## TypeScript Signatures

```ts
function coverageEntityName(region: string): string
```

## See Also

[`BoundaryRecorder`](BoundaryRecorder.md) · [`BoundaryRecorderDeps`](BoundaryRecorderDeps.md) · [`DEFAULT_COVERAGE_BUDGET_TOKENS`](DEFAULT_COVERAGE_BUDGET_TOKENS.md) · [`ExpectedRegion`](ExpectedRegion.md) · [`RecordCoverageInput`](RecordCoverageInput.md) · [`summarizeCoverage`](summarizeCoverage.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/BoundaryRecorder.ts#L60`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/BoundaryRecorder.ts#L60)

<!-- END GENERATED -->
