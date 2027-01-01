[MemoryJS Reference](../../index.md) / [utils](index.md) / sanitizeObject

# sanitizeObject

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:668`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L668)

**Usage**

```ts
sanitizeObject(obj)
```

Sanitizes an object by removing potentially dangerous keys. This prevents prototype pollution attacks when using Object.assign() or spread operators.

## Import

```ts
import { sanitizeObject } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** obj - The object to sanitize
- **Returns:** A new object with dangerous keys removed

### TypeScript signatures

```ts
function sanitizeObject<T extends Record<string, unknown>>(obj: T): Partial<T>
```

## Examples

**In[1]:=**
```ts
// Safe usage with Object.assign
const updates = sanitizeObject(userInput);
Object.assign(entity, updates);

// Protects against prototype pollution
const malicious = { __proto__: { admin: true } };
const safe = sanitizeObject(malicious); // { }
```
*Not executed during generation.*

## See Also

[`addUniqueTags`](addUniqueTags.md) · [`CommonSearchFilters`](CommonSearchFilters.md) · [`defaultMemoryPath`](defaultMemoryPath.md) · [`ensureMemoryFilePath`](ensureMemoryFilePath.md) · [`entityExists`](entityExists.md) · [`entityPassesFilters`](entityPassesFilters.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L668`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L668)

<!-- END GENERATED -->
