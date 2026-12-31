[MemoryJS Reference](../../index.md) / [utils](index.md) / ICompressionAdapter

# ICompressionAdapter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/compression/ICompressionAdapter.ts:35`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compression/ICompressionAdapter.ts#L35)

**Usage**

```ts
interface ICompressionAdapter
```

Synchronous compress / decompress pair. Implementations are expected to round-trip every byte sequence: `decompress(compress(x)) === x` for any input `x`. Throwing on malformed input is correct behavior — callers handle it as data corruption.

## Import

```ts
import type { ICompressionAdapter } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ICompressionAdapter
```

## Public Members

<a id="member-name"></a>
- `readonly name: string` — Stable name for diagnostics.
<a id="member-compress"></a>
- `compress(input: Buffer): Buffer` — Compress `input` into a (typically smaller) buffer. Implementations are free to return a buffer longer than the input when the input is incompressible — there's no contract guaranteeing size reduction. Callers that care about the bound should compare lengths before deciding to store the compressed form.
<a id="member-decompress"></a>
- `decompress(input: Buffer): Buffer` — Decompress a buffer previously produced by this adapter (or by a wire-compatible adapter). Throwing on corrupted / truncated / wrong-format input is correct — callers should treat the exception as data corruption signal.

## See Also

[`ZlibCompressionAdapter`](ZlibCompressionAdapter.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`addToSetBucket`](addToSetBucket.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/compression/ICompressionAdapter.ts#L35`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compression/ICompressionAdapter.ts#L35)

<!-- END GENERATED -->
