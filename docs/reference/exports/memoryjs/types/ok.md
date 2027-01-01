[MemoryJS Reference](../../index.md) / [types](index.md) / ok

# ok

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/types/result.ts:46`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/result.ts#L46)

**Usage**

```ts
ok(value)
```

Construct a success `Result`.

## Import

```ts
import { ok } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function ok<T>(value: T): Result<T, never>
```

## See Also

[`err`](err.md) · [`isErr`](isErr.md) · [`isOk`](isOk.md) · [`mapOk`](mapOk.md) · [`Result`](Result.md) · [`unwrap`](unwrap.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/result.ts#L46`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/result.ts#L46)

<!-- END GENERATED -->
