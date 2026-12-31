[MemoryJS Reference](../../index.md) / [utils](index.md) / fnv1aHash

# fnv1aHash

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:46`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L46)

**Usage**

```ts
fnv1aHash(text)
```

FNV-1a hash function for fast string hashing.

## Import

```ts
import { fnv1aHash } from '@danielsimonjr/memoryjs';
```

## Details

- This is a non-cryptographic hash function that provides good distribution for bucketing and deduplication purposes. It's optimized for speed and produces a 32-bit unsigned integer.
- FNV-1a has the following properties:
- Fast computation (single pass through string)
- Good distribution for hash table use
- Deterministic output for same input
- **Param:** text - The string to hash
- **Returns:** A 32-bit unsigned integer hash value

### TypeScript signatures

```ts
function fnv1aHash(text: string): number
```

## Examples

**In[1]:=**
```ts
const hash = fnv1aHash('hello');
console.log(hash); // 1335831723

// Use for bucketing similar entities
const bucket = fnv1aHash(entity.name.toLowerCase()) % numBuckets;
```
*Not executed during generation.*

## See Also

[`addUniqueTags`](addUniqueTags.md) · [`CommonSearchFilters`](CommonSearchFilters.md) · [`defaultMemoryPath`](defaultMemoryPath.md) · [`ensureMemoryFilePath`](ensureMemoryFilePath.md) · [`entityExists`](entityExists.md) · [`entityPassesFilters`](entityPassesFilters.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L46`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L46)

<!-- END GENERATED -->
