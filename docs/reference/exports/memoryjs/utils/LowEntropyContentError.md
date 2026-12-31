[MemoryJS Reference](../../index.md) / [utils](index.md) / LowEntropyContentError

# LowEntropyContentError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/errors.ts:410`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/errors.ts#L410)

**Usage**

```ts
new LowEntropyContentError(message)
```

Error thrown when content is rejected because its Shannon entropy is too low.

## Import

```ts
import { LowEntropyContentError } from '@danielsimonjr/memoryjs';
```

## Details

- Low entropy typically means the content is highly repetitive or contains very little information (e.g. a string of repeated characters).

### TypeScript signatures

```ts
class LowEntropyContentError
new LowEntropyContentError(message: string): LowEntropyContentError
```

## Public Members

<a id="member-code"></a>
- `readonly code: "LOW_ENTROPY_CONTENT"` — Stable error code for programmatic handling

## Examples

**In[1]:=**
```ts
throw new LowEntropyContentError('Content rejected: entropy 0.8 below threshold 1.5');
```
*Not executed during generation.*

## See Also

[`AttributionRequiredError`](AttributionRequiredError.md) · [`CycleDetectedError`](CycleDetectedError.md) · [`DuplicateEntityError`](DuplicateEntityError.md) · [`EntityNotFoundError`](EntityNotFoundError.md) · [`ErrorCode`](ErrorCode.md) · [`ErrorOptions`](ErrorOptions.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/errors.ts#L410`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/errors.ts#L410)

<!-- END GENERATED -->
