[MemoryJS Reference](../../index.md) / [types](index.md) / mapOk

# mapOk

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/types/result.ts:91`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/result.ts#L91)

**Usage**

```ts
mapOk(result, fn)
```

Map the success value with `fn`, passing failures through unchanged.

## Import

```ts
import { mapOk } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function mapOk<T, U, E>(result: Result<T, E>, fn: (value: T) => U): Result<U, E>
```

## See Also

[`err`](err.md) · [`isErr`](isErr.md) · [`isOk`](isOk.md) · [`ok`](ok.md) · [`Result`](Result.md) · [`unwrap`](unwrap.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/result.ts#L91`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/result.ts#L91)

<!-- END GENERATED -->
