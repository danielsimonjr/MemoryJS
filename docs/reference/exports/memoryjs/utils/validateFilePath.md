[MemoryJS Reference](../../index.md) / [utils](index.md) / validateFilePath

# validateFilePath

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:909`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L909)

**Usage**

```ts
validateFilePath(filePath, baseDir?, confineToBase?)
```

Validate and normalize a file path to prevent path traversal attacks.

## Import

```ts
import { validateFilePath } from '@danielsimonjr/memoryjs';
```

## Details

- This function:
- Normalizes the path to canonical form
- Converts relative paths to absolute paths
- Detects and prevents path traversal attempts (..)
- **Param:** filePath - The file path to validate
- **Param:** baseDir - Optional base directory for relative paths (defaults to process.cwd())
- **Param:** confineToBase - Whether to confine the resolved path to the base directory (defaults to true)
- **Returns:** Validated absolute file path
- **Throws:** FileOperationError If path traversal is detected or path is invalid

### TypeScript signatures

```ts
function validateFilePath(filePath: string, baseDir?: string, confineToBase?: boolean): string
```

## Examples

**In[1]:=**
```ts
// Valid paths
validateFilePath('/var/data/memory.jsonl', '/var/data', true); // Returns absolute path
validateFilePath('data/memory.jsonl'); // Returns absolute path from cwd

// Invalid paths (throws FileOperationError)
validateFilePath('../../../etc/passwd'); // Path traversal detected
validateFilePath('/var/data/../../../etc/passwd', '/var/data', true); // Path is outside the allowed directory
```
*Not executed during generation.*

## See Also

[`addUniqueTags`](addUniqueTags.md) · [`CommonSearchFilters`](CommonSearchFilters.md) · [`defaultMemoryPath`](defaultMemoryPath.md) · [`ensureMemoryFilePath`](ensureMemoryFilePath.md) · [`entityExists`](entityExists.md) · [`entityPassesFilters`](entityPassesFilters.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L909`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L909)

<!-- END GENERATED -->
