[MemoryJS Reference](../../index.md) / [utils](index.md) / ZlibCompressionAdapter

# ZlibCompressionAdapter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/compression/ICompressionAdapter.ts:87`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/compression/ICompressionAdapter.ts#L87)

**Usage**

```ts
new ZlibCompressionAdapter(level, maxOutputLength)
```

Zlib-backed reference implementation. Uses Node's built-in `deflateSync` / `inflateSync` (raw deflate, not gzip framing) for minimal overhead. The deflate format is wire-compatible with `pako` / `zlib` libraries in other languages, so a compressed blob produced here can be decompressed by any zlib-capable consumer.

## Import

```ts
import { ZlibCompressionAdapter } from '@danielsimonjr/memoryjs';
```

## Details

- **Quality knob:** `level` (0-9, default 6) trades compression ratio for speed. Level 0 is fastest (almost no compression); level 9 is smallest but ~3× slower than level 6. Default matches zlib's default and is well-tuned for general-purpose payloads.
- **Decompression-bomb guard (Sec8):** `decompress` caps the output size at 256 MB by default (a crafted few-KB deflate payload can otherwise expand to exhaust process memory). Configure per instance via the `maxOutputLength` constructor param, or globally via the `MEMORY_MAX_DECOMPRESSED_BYTES` env var (positive integer, bytes; read at construction). Exceeding the cap throws an error naming the limit.

## TypeScript Signatures

```ts
class ZlibCompressionAdapter
new ZlibCompressionAdapter(level?: number, maxOutputLength?: number): ZlibCompressionAdapter
```

## Public Members

<a id="member-name"></a>
- `readonly name: "zlib"` — Stable name for diagnostics.
<a id="member-compress"></a>
- `compress(input: Buffer): Buffer` — Compress `input` into a (typically smaller) buffer. Implementations are free to return a buffer longer than the input when the input is incompressible — there's no contract guaranteeing size reduction. Callers that care about the bound should compare lengths before deciding to store the compressed form.
<a id="member-decompress"></a>
- `decompress(input: Buffer): Buffer` — Decompress a buffer previously produced by this adapter (or by a wire-compatible adapter). Throwing on corrupted / truncated / wrong-format input is correct — callers should treat the exception as data corruption signal.

## Examples

**In[1]:=**
```ts
const adapter = new ZlibCompressionAdapter();
const compressed = adapter.compress(Buffer.from('hello world'));
const back = adapter.decompress(compressed);
console.log(back.toString()); // 'hello world'
```
*Not executed during generation.*

## See Also

[`ICompressionAdapter`](ICompressionAdapter.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`addToSetBucket`](addToSetBucket.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/compression/ICompressionAdapter.ts#L87`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/compression/ICompressionAdapter.ts#L87)

<!-- END GENERATED -->
