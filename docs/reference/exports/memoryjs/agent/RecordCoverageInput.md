[MemoryJS Reference](../../index.md) / [agent](index.md) / RecordCoverageInput

# RecordCoverageInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/bootstrap/BoundaryRecorder.ts:26`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/BoundaryRecorder.ts#L26)

**Usage**

```ts
interface RecordCoverageInput
```

Input of BoundaryRecorder.record.

## Import

```ts
import type { RecordCoverageInput } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RecordCoverageInput
```

## Public Members

<a id="member-region"></a>
- `region: string` — Region name (upsert key, through its slug).
<a id="member-status"></a>
- `status: "absent" | "partial" | "present"` — Status of the region.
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
- Source [`src/agent/bootstrap/BoundaryRecorder.ts#L26`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/BoundaryRecorder.ts#L26)

<!-- END GENERATED -->
