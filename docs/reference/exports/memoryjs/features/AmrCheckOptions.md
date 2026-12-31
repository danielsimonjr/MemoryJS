[MemoryJS Reference](../../index.md) / [features](index.md) / AmrCheckOptions

# AmrCheckOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/AmrReader.ts:119`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrReader.ts#L119)

**Usage**

```ts
interface AmrCheckOptions
```

Options of {@link checkAmr}: the reader options plus the secret patterns.

## Import

```ts
import type { AmrCheckOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface AmrCheckOptions
```

## Public Members

<a id="member-patterns"></a>
- `patterns?: readonly SecretPattern[]` — Secret patterns to scan with. Without it, `checkAmr` loads them from the environment (see `loadSecretPatterns`). A list that is not valid gives one `bad-patterns` issue.
<a id="member-maxfilebytes"></a>
- `maxFileBytes?: number` — Largest file the reader reads, in bytes.
<a id="member-maxtotalbytes"></a>
- `maxTotalBytes?: number` — Largest total of file text in one context load, in UTF-8 bytes.
<a id="member-maxfiles"></a>
- `maxFiles?: number` — Largest number of files in one context load, `MEMORY.md` included.
<a id="member-maxdepth"></a>
- `maxDepth?: number` — Deepest link level that the loader follows. `MEMORY.md` is level 0.
<a id="member-maxindexbytes"></a>
- `maxIndexBytes?: number` — Largest `MEMORY.md` that `checkAmr` accepts, in bytes.
<a id="member-maxlinkchars"></a>
- `maxLinkChars?: number` — Longest link text that {@link checkAmrLink} accepts, in UTF-16 code units.
<a id="member-ignore"></a>
- `ignore?: string[]` — Names that the reader refuses and the walk skips, in any case.

## See Also

[`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AmrCheckReport`](AmrCheckReport.md) · [`AmrContext`](AmrContext.md) · [`AmrIssue`](AmrIssue.md) · [`AmrIssueCode`](AmrIssueCode.md) · [`AmrLinkCheck`](AmrLinkCheck.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrReader.ts#L119`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrReader.ts#L119)

<!-- END GENERATED -->
