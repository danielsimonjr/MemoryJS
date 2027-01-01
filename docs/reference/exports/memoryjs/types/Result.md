[MemoryJS Reference](../../index.md) / [types](index.md) / Result

# Result

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/result.ts:41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/result.ts#L41)

**Usage**

```ts
type Result
```

A value that is either a success (`ok: true` carrying `value`) or a failure (`ok: false` carrying `error`). `E` defaults to `Error`.

## Import

```ts
import type { Result } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type Result<T, E = Error> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E };
```

## See Also

[`err`](err.md) · [`isErr`](isErr.md) · [`isOk`](isOk.md) · [`mapOk`](mapOk.md) · [`ok`](ok.md) · [`unwrap`](unwrap.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/result.ts#L41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/result.ts#L41)

<!-- END GENERATED -->
