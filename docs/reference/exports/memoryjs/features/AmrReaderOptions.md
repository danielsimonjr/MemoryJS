[MemoryJS Reference](../../index.md) / [features](index.md) / AmrReaderOptions

# AmrReaderOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/AmrReader.ts:17`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrReader.ts#L17)

**Usage**

```ts
interface AmrReaderOptions
```

Limits for the reader. Every function takes a partial object over these defaults.

## Import

```ts
import type { AmrReaderOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AmrReaderOptions
```

## Public Members

<a id="member-maxfilebytes"></a>
- `maxFileBytes: number` — Largest file the reader reads, in bytes.
<a id="member-maxtotalbytes"></a>
- `maxTotalBytes: number` — Largest total of file text in one context load, in UTF-8 bytes.
<a id="member-maxfiles"></a>
- `maxFiles: number` — Largest number of files in one context load, `MEMORY.md` included.
<a id="member-maxdepth"></a>
- `maxDepth: number` — Deepest link level that the loader follows. `MEMORY.md` is level 0.
<a id="member-maxindexbytes"></a>
- `maxIndexBytes: number` — Largest `MEMORY.md` that `checkAmr` accepts, in bytes.
<a id="member-maxlinkchars"></a>
- `maxLinkChars: number` — Longest link text that checkAmrLink accepts, in UTF-16 code units.
<a id="member-ignore"></a>
- `ignore: string[]` — Names that the reader refuses and the walk skips, in any case.

## See Also

[`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AmrCheckOptions`](AmrCheckOptions.md) · [`AmrCheckReport`](AmrCheckReport.md) · [`AmrContext`](AmrContext.md) · [`AmrIssue`](AmrIssue.md) · [`AmrIssueCode`](AmrIssueCode.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrReader.ts#L17`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrReader.ts#L17)

<!-- END GENERATED -->
