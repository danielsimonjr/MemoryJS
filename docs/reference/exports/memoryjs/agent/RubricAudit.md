[MemoryJS Reference](../../index.md) / [agent](index.md) / RubricAudit

# RubricAudit

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/evaluation/RubricAudit.ts:201`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/evaluation/RubricAudit.ts#L201)

**Usage**

```ts
new RubricAudit(defaults?)
```

Class wrapper over auditRubrics with default options, for symmetry with the other manager classes.

## Import

```ts
import { RubricAudit } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class RubricAudit
new RubricAudit(defaults?: RubricAuditOptions): RubricAudit
```

## Public Members

<a id="member-auditrubrics"></a>
- `auditRubrics(tasks: readonly TaskRecord[], opts?: RubricAuditOptions): RubricIssue[]` — Audit task rubrics. Same semantics as the module-level auditRubrics.

## Examples

**In[1]:=**
```ts
const audit = new RubricAudit({ excludedByCategory: { hardware: ['Pixel'] } });
const issues = audit.auditRubrics(tasks);
```
*Not executed during generation.*

## See Also

[`auditRubrics`](auditRubrics.md) · [`RubricAuditOptions`](RubricAuditOptions.md) · [`RubricIssue`](RubricIssue.md) · [`RubricIssueKind`](RubricIssueKind.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/evaluation/RubricAudit.ts#L201`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/evaluation/RubricAudit.ts#L201)

<!-- END GENERATED -->
