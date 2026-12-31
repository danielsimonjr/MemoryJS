[MemoryJS Reference](../../index.md) / [features](index.md) / AmrCheckReport

# AmrCheckReport

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/AmrReader.ts:128`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrReader.ts#L128)

**Usage**

```ts
interface AmrCheckReport
```

Result of {@link checkAmr}.

## Import

```ts
import type { AmrCheckReport } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface AmrCheckReport
```

## Public Members

<a id="member-files"></a>
- `files: number` — Number of walked `.md` files.
<a id="member-issues"></a>
- `issues: AmrIssue[]` — Issues, sorted by file and then by line.

## See Also

[`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AmrCheckOptions`](AmrCheckOptions.md) · [`AmrContext`](AmrContext.md) · [`AmrIssue`](AmrIssue.md) · [`AmrIssueCode`](AmrIssueCode.md) · [`AmrLinkCheck`](AmrLinkCheck.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrReader.ts#L128`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrReader.ts#L128)

<!-- END GENERATED -->
