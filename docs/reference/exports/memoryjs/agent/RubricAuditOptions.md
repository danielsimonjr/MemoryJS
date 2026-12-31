[MemoryJS Reference](../../index.md) / [agent](index.md) / RubricAuditOptions

# RubricAuditOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/evaluation/RubricAudit.ts:34`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/RubricAudit.ts#L34)

**Usage**

```ts
interface RubricAuditOptions
```

Options for {@link auditRubrics}.

## Import

```ts
import type { RubricAuditOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface RubricAuditOptions
```

## Public Members

<a id="member-excludedbycategory"></a>
- `excludedByCategory?: Record<string, string[]>` — Set members that the task's category excludes, keyed by category. A set criterion that lists one of these members is reported as `admits`.

## See Also

[`auditRubrics`](auditRubrics.md) · [`RubricAudit`](RubricAudit.md) · [`RubricIssue`](RubricIssue.md) · [`RubricIssueKind`](RubricIssueKind.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/evaluation/RubricAudit.ts#L34`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/RubricAudit.ts#L34)

<!-- END GENERATED -->
