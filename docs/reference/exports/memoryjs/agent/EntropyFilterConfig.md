[MemoryJS Reference](../../index.md) / [agent](index.md) / EntropyFilterConfig

# EntropyFilterConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/EntropyFilter.ts:22`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/EntropyFilter.ts#L22)

**Usage**

```ts
interface EntropyFilterConfig
```

Configuration for entropy filtering.

## Import

```ts
import type { EntropyFilterConfig } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface EntropyFilterConfig
```

## Public Members

<a id="member-minentropy"></a>
- `minEntropy?: number` — Minimum Shannon entropy in bits for content to pass the filter. - 0.0 = no filtering - 1.5 = default (removes nearly constant strings) - 3.0 = strict (requires reasonable variety)
<a id="member-minlength"></a>
- `minLength?: number` — Minimum content length in characters before entropy check is applied. Very short strings are allowed through regardless of entropy. Default: 10

## See Also

[`computeEntropy`](computeEntropy.md) · [`EntropyFilterStage`](EntropyFilterStage.md) · [`passesEntropyFilter`](passesEntropyFilter.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/EntropyFilter.ts#L22`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/EntropyFilter.ts#L22)

<!-- END GENERATED -->
