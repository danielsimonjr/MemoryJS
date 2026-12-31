[MemoryJS Reference](../../index.md) / [agent](index.md) / RubricIssue

# RubricIssue

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/evaluation/RubricAudit.ts:22`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/RubricAudit.ts#L22)

**Usage**

```ts
interface RubricIssue
```

One rubric defect for human review.

## Import

```ts
import type { RubricIssue } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface RubricIssue
```

## Public Members

<a id="member-taskid"></a>
- `taskId: string` — Task whose rubric contains the defect.
<a id="member-criterionid"></a>
- `criterionId: string` — Criterion that contains the defect.
<a id="member-kind"></a>
- `kind: RubricIssueKind` — Defect class.
<a id="member-detail"></a>
- `detail: string` — Short human-readable explanation.

## See Also

[`auditRubrics`](auditRubrics.md) · [`RubricAudit`](RubricAudit.md) · [`RubricAuditOptions`](RubricAuditOptions.md) · [`RubricIssueKind`](RubricIssueKind.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/evaluation/RubricAudit.ts#L22`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/RubricAudit.ts#L22)

<!-- END GENERATED -->
