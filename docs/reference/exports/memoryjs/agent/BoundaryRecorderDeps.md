[MemoryJS Reference](../../index.md) / [agent](index.md) / BoundaryRecorderDeps

# BoundaryRecorderDeps

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/bootstrap/BoundaryRecorder.ts:44`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/BoundaryRecorder.ts#L44)

**Usage**

```ts
interface BoundaryRecorderDeps
```

Dependencies of {@link BoundaryRecorder}.

## Import

```ts
import type { BoundaryRecorderDeps } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface BoundaryRecorderDeps
```

## Public Members

<a id="member-storage"></a>
- `storage: IGraphStorage` — Storage that holds the coverage entities.
<a id="member-entitymanager"></a>
- `entityManager?: EntityManager` — Write path (pass `ctx.entityManager` for governance).
<a id="member-now"></a>
- `now?: () => Date` — Clock used for `recordedAt` (default: now).

## See Also

[`BoundaryRecorder`](BoundaryRecorder.md) · [`coverageEntityName`](coverageEntityName.md) · [`DEFAULT_COVERAGE_BUDGET_TOKENS`](DEFAULT_COVERAGE_BUDGET_TOKENS.md) · [`ExpectedRegion`](ExpectedRegion.md) · [`RecordCoverageInput`](RecordCoverageInput.md) · [`summarizeCoverage`](summarizeCoverage.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/BoundaryRecorder.ts#L44`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/BoundaryRecorder.ts#L44)

<!-- END GENERATED -->
