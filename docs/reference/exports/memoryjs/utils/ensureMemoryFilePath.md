[MemoryJS Reference](../../index.md) / [utils](index.md) / ensureMemoryFilePath

# ensureMemoryFilePath

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:987`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L987)

**Usage**

```ts
ensureMemoryFilePath()
```

Ensure memory file path with backward compatibility migration.

## Import

```ts
import { ensureMemoryFilePath } from '@danielsimonjr/memoryjs';
```

## Details

- Handles: 1. Custom MEMORY_FILE_PATH environment variable (with path traversal protection) 2. Backward compatibility: migrates memory.json to memory.jsonl 3. Absolute vs relative path resolution
- **Returns:** Resolved and validated memory file path
- **Throws:** FileOperationError If path traversal is detected in MEMORY_FILE_PATH

### TypeScript signatures

```ts
function ensureMemoryFilePath(): Promise<string>
```

## Examples

**In[1]:=**
```ts
// Use environment variable
process.env.MEMORY_FILE_PATH = '/data/memory.jsonl';
const path = await ensureMemoryFilePath(); // '/data/memory.jsonl'

// Use default path
delete process.env.MEMORY_FILE_PATH;
const path = await ensureMemoryFilePath(); // './memory.jsonl'

// Invalid path (throws error)
process.env.MEMORY_FILE_PATH = '../../../etc/passwd';
await ensureMemoryFilePath(); // Throws FileOperationError
```
*Not executed during generation.*

## See Also

[`addUniqueTags`](addUniqueTags.md) · [`CommonSearchFilters`](CommonSearchFilters.md) · [`defaultMemoryPath`](defaultMemoryPath.md) · [`entityExists`](entityExists.md) · [`entityPassesFilters`](entityPassesFilters.md) · [`escapeCsvFormula`](escapeCsvFormula.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L987`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L987)

<!-- END GENERATED -->
