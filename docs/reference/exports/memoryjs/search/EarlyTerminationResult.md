[MemoryJS Reference](../../index.md) / [search](index.md) / EarlyTerminationResult

# EarlyTerminationResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/EarlyTerminationManager.ts:30`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/EarlyTerminationManager.ts#L30)

**Usage**

```ts
interface EarlyTerminationResult
```

The outcome of a search with early termination.

## Import

```ts
import type { EarlyTerminationResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface EarlyTerminationResult
```

## Public Members

<a id="member-results"></a>
- `results: HybridSearchResult[]` — *Unverified: no doc comment*
<a id="member-executedlayers"></a>
- `executedLayers: SearchLayer[]` — *Unverified: no doc comment*
<a id="member-adequacy"></a>
- `adequacy: AdequacyCheck` — *Unverified: no doc comment*
<a id="member-earlyterminated"></a>
- `earlyTerminated: boolean` — *Unverified: no doc comment*
<a id="member-executiontimems"></a>
- `executionTimeMs: number` — *Unverified: no doc comment*

## See Also

[`AdequacyCheck`](AdequacyCheck.md) · [`EarlyTerminationManager`](EarlyTerminationManager.md) · [`EarlyTerminationOptions`](EarlyTerminationOptions.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/EarlyTerminationManager.ts#L30`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/EarlyTerminationManager.ts#L30)

<!-- END GENERATED -->
