[MemoryJS Reference](../../index.md) / [features](index.md) / walkAmrMarkdown

# walkAmrMarkdown

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrReader.ts:722`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrReader.ts#L722)

**Usage**

```ts
walkAmrMarkdown(root, opts?, onSkip?)
```

List every Markdown file below a memory root, with no file budget. The walk skips the ignored names and symbolic links, and reports each path that the reader refuses and each folder that it cannot list to `onSkip`. The `.md` suffix matches in any case. It never reads file text.

## Import

```ts
import { walkAmrMarkdown } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** root - Memory root (absolute).
- **Param:** opts - Partial reader options; only `ignore` applies.
- **Param:** onSkip - Optional; receives each skipped path and the reason.
- **Returns:** Repo-relative paths with `/`, sorted by code point.
- **Throws:** Error when the root itself cannot be listed.

### TypeScript signatures

```ts
function walkAmrMarkdown(root: string, opts?: Partial<AmrReaderOptions>, onSkip?: (path: string, reason: string) => void): Promise<string[]>
```

## See Also

[`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AmrCheckOptions`](AmrCheckOptions.md) · [`AmrCheckReport`](AmrCheckReport.md) · [`AmrContext`](AmrContext.md) · [`AmrIssue`](AmrIssue.md) · [`AmrIssueCode`](AmrIssueCode.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrReader.ts#L722`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrReader.ts#L722)

<!-- END GENERATED -->
