[MemoryJS Reference](../../index.md) / [agent](index.md) / RubricAuditOptions

# RubricAuditOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/evaluation/RubricAudit.ts:34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/evaluation/RubricAudit.ts#L34)

**Usage**

```ts
interface RubricAuditOptions
```

Options for auditRubrics.

## Import

```ts
import type { RubricAuditOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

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
- Source [`src/agent/evaluation/RubricAudit.ts#L34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/evaluation/RubricAudit.ts#L34)

<!-- END GENERATED -->
