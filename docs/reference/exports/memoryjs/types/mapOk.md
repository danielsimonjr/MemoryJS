[MemoryJS Reference](../../index.md) / [types](index.md) / mapOk

# mapOk

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/types/result.ts:91`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/result.ts#L91)

**Usage**

```ts
mapOk(result, fn)
```

Map the success value with `fn`, passing failures through unchanged.

## Import

```ts
import { mapOk } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function mapOk<T, U, E>(result: Result<T, E>, fn: (value: T) => U): Result<U, E>
```

## See Also

[`err`](err.md) · [`isErr`](isErr.md) · [`isOk`](isOk.md) · [`ok`](ok.md) · [`Result`](Result.md) · [`unwrap`](unwrap.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/result.ts#L91`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/result.ts#L91)

<!-- END GENERATED -->
