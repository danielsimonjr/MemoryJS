[MemoryJS Reference](../../index.md) / [types](index.md) / isErr

# isErr

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/types/result.ts:63`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/result.ts#L63)

**Usage**

```ts
isErr(result)
```

Type guard: narrows a `Result` to its failure variant.

## Import

```ts
import { isErr } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function isErr<T, E>(result: Result<T, E>): result is { readonly ok: false; readonly error: E; }
```

## See Also

[`err`](err.md) · [`isOk`](isOk.md) · [`mapOk`](mapOk.md) · [`ok`](ok.md) · [`Result`](Result.md) · [`unwrap`](unwrap.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/result.ts#L63`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/result.ts#L63)

<!-- END GENERATED -->
