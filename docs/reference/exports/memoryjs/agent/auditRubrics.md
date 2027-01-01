[MemoryJS Reference](../../index.md) / [agent](index.md) / auditRubrics

# auditRubrics

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/evaluation/RubricAudit.ts:130`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/evaluation/RubricAudit.ts#L130)

**Usage**

```ts
auditRubrics(tasks, opts?)
```

Audit every criterion of every task and return the defects found. Pure and deterministic: the same input always yields the same issues, in task then criterion order.

## Import

```ts
import { auditRubrics } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** tasks - Task records to audit.
- **Param:** opts - Optional category exclusions for the `admits` check.
- **Returns:** Defects for human review (empty when the rubrics are clean).

### TypeScript signatures

```ts
function auditRubrics(tasks: readonly TaskRecord[], opts?: RubricAuditOptions): RubricIssue[]
```

## Examples

**In[1]:=**
```ts
const issues = auditRubrics(tasks, { excludedByCategory: { hardware: ['Pixel'] } });
```
*Not executed during generation.*

## See Also

[`RubricAudit`](RubricAudit.md) · [`RubricAuditOptions`](RubricAuditOptions.md) · [`RubricIssue`](RubricIssue.md) · [`RubricIssueKind`](RubricIssueKind.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/evaluation/RubricAudit.ts#L130`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/evaluation/RubricAudit.ts#L130)

<!-- END GENERATED -->
