[MemoryJS Reference](../../index.md) / [features](index.md) / checkAmrLink

# checkAmrLink

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrReader.ts:258`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrReader.ts#L258)

**Usage**

```ts
checkAmrLink(link, opts)
```

Check one raw link before any path work. The first failing rule gives the reason.

## Import

```ts
import { checkAmrLink } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** link - Link text as `extractLinks` returns it.
- **Param:** opts - Partial reader options; `maxLinkChars` applies.
- **Returns:** The candidate paths, or the refusal reason.

## TypeScript Signatures

```ts
function checkAmrLink(link: string, opts?: Partial<AmrReaderOptions>): AmrLinkCheck
```

## See Also

[`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AmrCheckOptions`](AmrCheckOptions.md) · [`AmrCheckReport`](AmrCheckReport.md) · [`AmrContext`](AmrContext.md) · [`AmrIssue`](AmrIssue.md) · [`AmrIssueCode`](AmrIssueCode.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrReader.ts#L258`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrReader.ts#L258)

<!-- END GENERATED -->
