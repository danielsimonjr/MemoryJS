[MemoryJS Reference](../../index.md) / [features](index.md) / checkAmrLink

# checkAmrLink

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrReader.ts:258`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrReader.ts#L258)

**Usage**

```ts
checkAmrLink(link, opts?)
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

### TypeScript signatures

```ts
function checkAmrLink(link: string, opts?: Partial<AmrReaderOptions>): AmrLinkCheck
```

## See Also

[`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AmrCheckOptions`](AmrCheckOptions.md) · [`AmrCheckReport`](AmrCheckReport.md) · [`AmrContext`](AmrContext.md) · [`AmrIssue`](AmrIssue.md) · [`AmrIssueCode`](AmrIssueCode.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrReader.ts#L258`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrReader.ts#L258)

<!-- END GENERATED -->
