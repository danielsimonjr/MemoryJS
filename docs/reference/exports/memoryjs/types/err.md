[MemoryJS Reference](../../index.md) / [types](index.md) / err

# err

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/types/result.ts:51`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/result.ts#L51)

**Usage**

```ts
err(error)
```

Construct a failure `Result`.

## Import

```ts
import { err } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function err<E>(error: E): Result<never, E>
```

## See Also

[`isErr`](isErr.md) · [`isOk`](isOk.md) · [`mapOk`](mapOk.md) · [`ok`](ok.md) · [`Result`](Result.md) · [`unwrap`](unwrap.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/result.ts#L51`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/result.ts#L51)

<!-- END GENERATED -->
