[MemoryJS Reference](../../index.md) / [features](index.md) / AmrIssue

# AmrIssue

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/AmrReader.ts:104`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrReader.ts#L104)

**Usage**

```ts
interface AmrIssue
```

One problem that checkAmr found.

## Import

```ts
import type { AmrIssue } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AmrIssue
```

## Public Members

<a id="member-file"></a>
- `file: string` — Repo-relative path with `/`.
<a id="member-line"></a>
- `line?: number` — Physical line where the bullet starts, starting at 1. Absent when the issue has no line. A `bad-patterns` issue has no file and uses line 0.
<a id="member-code"></a>
- `code: AmrIssueCode` — Issue code.
<a id="member-detail"></a>
- `detail: string` — Short reason or value.

## See Also

[`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AmrCheckOptions`](AmrCheckOptions.md) · [`AmrCheckReport`](AmrCheckReport.md) · [`AmrContext`](AmrContext.md) · [`AmrIssueCode`](AmrIssueCode.md) · [`AmrLinkCheck`](AmrLinkCheck.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrReader.ts#L104`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrReader.ts#L104)

<!-- END GENERATED -->
