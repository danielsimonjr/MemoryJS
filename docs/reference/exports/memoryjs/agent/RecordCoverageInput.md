[MemoryJS Reference](../../index.md) / [agent](index.md) / RecordCoverageInput

# RecordCoverageInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/bootstrap/BoundaryRecorder.ts:26`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/BoundaryRecorder.ts#L26)

**Usage**

```ts
interface RecordCoverageInput
```

Input of {@link BoundaryRecorder.record}.

## Import

```ts
import type { RecordCoverageInput } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface RecordCoverageInput
```

## Public Members

<a id="member-region"></a>
- `region: string` — Region name (upsert key, through its slug).
<a id="member-status"></a>
- `status: "partial" | "present" | "absent"` — Status of the region.
<a id="member-evidence"></a>
- `evidence?: SkillSource[]` — Sources supporting the status.
<a id="member-note"></a>
- `note?: string` — Free-form note.

## See Also

[`BoundaryRecorder`](BoundaryRecorder.md) · [`BoundaryRecorderDeps`](BoundaryRecorderDeps.md) · [`coverageEntityName`](coverageEntityName.md) · [`DEFAULT_COVERAGE_BUDGET_TOKENS`](DEFAULT_COVERAGE_BUDGET_TOKENS.md) · [`ExpectedRegion`](ExpectedRegion.md) · [`summarizeCoverage`](summarizeCoverage.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/BoundaryRecorder.ts#L26`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/BoundaryRecorder.ts#L26)

<!-- END GENERATED -->
