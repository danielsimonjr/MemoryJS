[MemoryJS Reference](../../index.md) / [features](index.md) / findCaseDuplicates

# findCaseDuplicates

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrReader.ts:556`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrReader.ts#L556)

**Usage**

```ts
findCaseDuplicates(paths)
```

Group paths that are equal after NFC normalisation and lower case.

## Import

```ts
import { findCaseDuplicates } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** paths - Repo-relative paths.
- **Returns:** Groups of two or more paths. Each group is sorted, and the groups are sorted by their first member.

## TypeScript Signatures

```ts
function findCaseDuplicates(paths: string[]): string[][]
```

## See Also

[`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AmrCheckOptions`](AmrCheckOptions.md) · [`AmrCheckReport`](AmrCheckReport.md) · [`AmrContext`](AmrContext.md) · [`AmrIssue`](AmrIssue.md) · [`AmrIssueCode`](AmrIssueCode.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrReader.ts#L556`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrReader.ts#L556)

<!-- END GENERATED -->
