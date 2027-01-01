[MemoryJS Reference](../../index.md) / [types](index.md) / unwrapOr

# unwrapOr

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/types/result.ts:84`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/result.ts#L84)

**Usage**

```ts
unwrapOr(result, fallback)
```

Return the success value, or `fallback` on failure.

## Import

```ts
import { unwrapOr } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function unwrapOr<T, E>(result: Result<T, E>, fallback: T): T
```

## See Also

[`err`](err.md) · [`isErr`](isErr.md) · [`isOk`](isOk.md) · [`mapOk`](mapOk.md) · [`ok`](ok.md) · [`Result`](Result.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/result.ts#L84`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/result.ts#L84)

<!-- END GENERATED -->
