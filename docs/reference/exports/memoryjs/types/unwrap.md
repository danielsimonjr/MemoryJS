[MemoryJS Reference](../../index.md) / [types](index.md) / unwrap

# unwrap

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/types/result.ts:76`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/result.ts#L76)

**Usage**

```ts
unwrap(result)
```

Return the success value, or **throw** the error.

## Import

```ts
import { unwrap } from '@danielsimonjr/memoryjs';
```

## Details

- Use only when a failure is genuinely unexpected at the call site — i.e. you are deliberately converting a domain `Result` back into a thrown programmer error. A non-`Error` error value is wrapped in an `Error`.

### TypeScript signatures

```ts
function unwrap<T, E>(result: Result<T, E>): T
```

## See Also

[`err`](err.md) · [`isErr`](isErr.md) · [`isOk`](isOk.md) · [`mapOk`](mapOk.md) · [`ok`](ok.md) · [`Result`](Result.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/result.ts#L76`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/result.ts#L76)

<!-- END GENERATED -->
