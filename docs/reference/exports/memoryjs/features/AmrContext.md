[MemoryJS Reference](../../index.md) / [features](index.md) / AmrContext

# AmrContext

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/AmrReader.ts:77`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrReader.ts#L77)

**Usage**

```ts
interface AmrContext
```

Result of loadAmrContext.

## Import

```ts
import type { AmrContext } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AmrContext
```

## Public Members

<a id="member-text"></a>
- `text: string` — One labelled data block with every admitted file.
<a id="member-files"></a>
- `files: string[]` — Repo-relative paths with `/`, in read order. `MEMORY.md` is first.
<a id="member-truncated"></a>
- `truncated: boolean` — True when a budget cut `MEMORY.md` or skipped a file.
<a id="member-warnings"></a>
- `warnings: string[]` — Unsafe, refused and dangling links.

## See Also

[`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AmrCheckOptions`](AmrCheckOptions.md) · [`AmrCheckReport`](AmrCheckReport.md) · [`AmrIssue`](AmrIssue.md) · [`AmrIssueCode`](AmrIssueCode.md) · [`AmrLinkCheck`](AmrLinkCheck.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrReader.ts#L77`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrReader.ts#L77)

<!-- END GENERATED -->
