[MemoryJS Reference](../../index.md) / [agent](index.md) / RubricAudit

# RubricAudit

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/evaluation/RubricAudit.ts:201`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/RubricAudit.ts#L201)

**Usage**

```ts
new RubricAudit(defaults)
```

Class wrapper over {@link auditRubrics} with default options, for symmetry with the other manager classes.

## Import

```ts
import { RubricAudit } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class RubricAudit
new RubricAudit(defaults?: RubricAuditOptions): RubricAudit
```

## Public Members

<a id="member-auditrubrics"></a>
- `auditRubrics(tasks: readonly TaskRecord[], opts?: RubricAuditOptions): RubricIssue[]` — Audit task rubrics. Same semantics as the module-level {@link auditRubrics}.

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
- Source [`src/agent/evaluation/RubricAudit.ts#L201`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/RubricAudit.ts#L201)

<!-- END GENERATED -->
