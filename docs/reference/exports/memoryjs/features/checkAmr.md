[MemoryJS Reference](../../index.md) / [features](index.md) / checkAmr

# checkAmr

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrReader.ts:622`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrReader.ts#L622)

**Usage**

```ts
checkAmr(root, opts?)
```

Check a whole memory repo and report every problem with its file and line. `checkAmr` reads each walked file once. `checkAmr` resolves link targets without a read. It scans each walked file for secret patterns and reports the pattern id only.

## Import

```ts
import { checkAmr } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** root - Memory root (absolute).
- **Param:** opts - Partial reader options and the optional secret patterns.
- **Returns:** The walked file count and the sorted issues.

### TypeScript signatures

```ts
function checkAmr(root: string, opts?: AmrCheckOptions): Promise<AmrCheckReport>
```

## See Also

[`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AmrCheckOptions`](AmrCheckOptions.md) · [`AmrCheckReport`](AmrCheckReport.md) · [`AmrContext`](AmrContext.md) · [`AmrIssue`](AmrIssue.md) · [`AmrIssueCode`](AmrIssueCode.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrReader.ts#L622`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrReader.ts#L622)

<!-- END GENERATED -->
