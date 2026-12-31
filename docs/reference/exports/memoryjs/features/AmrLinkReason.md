[MemoryJS Reference](../../index.md) / [features](index.md) / AmrLinkReason

# AmrLinkReason

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/features/amr/AmrReader.ts:46`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrReader.ts#L46)

**Usage**

```ts
type AmrLinkReason
```

Why a link or a path is refused.

## Import

```ts
import type { AmrLinkReason } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type AmrLinkReason =
  | 'empty'
  | 'too-long'
  | 'absolute'
  | 'backslash'
  | 'traversal'
  | 'dot-segment'
  | 'empty-segment'
  | 'control'
  | 'colon'
  | 'windows-char'
  | 'edge-space-or-dot'
  | 'reserved-name'
  | 'git-dir'
  | 'hidden';
```

## See Also

[`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AmrCheckOptions`](AmrCheckOptions.md) · [`AmrCheckReport`](AmrCheckReport.md) · [`AmrContext`](AmrContext.md) · [`AmrIssue`](AmrIssue.md) · [`AmrIssueCode`](AmrIssueCode.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrReader.ts#L46`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrReader.ts#L46)

<!-- END GENERATED -->
