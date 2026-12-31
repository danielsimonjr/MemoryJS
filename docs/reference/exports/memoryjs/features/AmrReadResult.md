[MemoryJS Reference](../../index.md) / [features](index.md) / AmrReadResult

# AmrReadResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/features/amr/AmrReader.ts:68`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrReader.ts#L68)

**Usage**

```ts
type AmrReadResult
```

Result of {@link readAmrFile}. `code` is a short error code (for example `EBUSY`), never a path.

## Import

```ts
import type { AmrReadResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type AmrReadResult =
  | { ok: true; text: string }
  | {
      ok: false;
      reason: 'invalid-path' | 'missing' | 'not-regular' | 'symlink' | 'outside-root' | 'excluded' | 'too-large';
    }
  | { ok: false; reason: 'unreadable'; code: string };
```

## See Also

[`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AmrCheckOptions`](AmrCheckOptions.md) · [`AmrCheckReport`](AmrCheckReport.md) · [`AmrContext`](AmrContext.md) · [`AmrIssue`](AmrIssue.md) · [`AmrIssueCode`](AmrIssueCode.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrReader.ts#L68`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrReader.ts#L68)

<!-- END GENERATED -->
