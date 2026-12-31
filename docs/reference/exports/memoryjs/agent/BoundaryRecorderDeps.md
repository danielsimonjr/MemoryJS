[MemoryJS Reference](../../index.md) / [agent](index.md) / BoundaryRecorderDeps

# BoundaryRecorderDeps

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/bootstrap/BoundaryRecorder.ts:44`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/BoundaryRecorder.ts#L44)

**Usage**

```ts
interface BoundaryRecorderDeps
```

Dependencies of BoundaryRecorder.

## Import

```ts
import type { BoundaryRecorderDeps } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface BoundaryRecorderDeps
```

## Public Members

<a id="member-storage"></a>
- `storage: IGraphStorage` — Storage that holds the coverage entities.
<a id="member-entitymanager"></a>
- `entityManager?: EntityManager` — Write path (pass `ctx.entityManager` for governance).
<a id="member-now"></a>
- `now?: (() => Date)` — Clock used for `recordedAt` (default: now).

## See Also

[`BoundaryRecorder`](BoundaryRecorder.md) · [`coverageEntityName`](coverageEntityName.md) · [`DEFAULT_COVERAGE_BUDGET_TOKENS`](DEFAULT_COVERAGE_BUDGET_TOKENS.md) · [`ExpectedRegion`](ExpectedRegion.md) · [`RecordCoverageInput`](RecordCoverageInput.md) · [`summarizeCoverage`](summarizeCoverage.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/BoundaryRecorder.ts#L44`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/BoundaryRecorder.ts#L44)

<!-- END GENERATED -->
