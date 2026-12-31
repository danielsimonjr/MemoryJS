[MemoryJS Reference](../../index.md) / [types](index.md) / ValidationReport

# ValidationReport

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:723`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L723)

**Usage**

```ts
interface ValidationReport
```

Complete validation report for the knowledge graph.

## Import

```ts
import type { ValidationReport } from '@danielsimonjr/memoryjs';
```

## Details

- Contains errors (critical issues) and warnings (non-critical issues) along with summary statistics.

### TypeScript signatures

```ts
interface ValidationReport
```

## Public Members

<a id="member-isvalid"></a>
- `isValid: boolean` — True if graph has no issues (warnings are acceptable)
<a id="member-issues"></a>
- `issues: ValidationIssue[]` — Array of critical issues found
<a id="member-warnings"></a>
- `warnings: ValidationWarning[]` — Array of warnings (non-critical issues)
<a id="member-summary"></a>
- `summary: { totalErrors: number; totalWarnings: number; orphanedRelationsCount: number; entitiesWithoutRelationsCount: number; }` — Summary statistics of validation results

## Examples

**In[1]:=**
```ts
const report: ValidationReport = {
  isValid: false,
  issues: [
    { type: 'orphaned_relation', message: 'Relation references non-existent entity', details: {...} }
  ],
  warnings: [
    { type: 'isolated_entity', message: 'Entity has no relations', details: {...} }
  ],
  summary: {
    totalErrors: 1,
    totalWarnings: 1,
    orphanedRelationsCount: 1,
    entitiesWithoutRelationsCount: 1
  }
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L723`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L723)

<!-- END GENERATED -->
