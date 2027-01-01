[MemoryJS Reference](../../index.md) / [utils](index.md) / IndexHealthSnapshot

# IndexHealthSnapshot

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/IIndexHealth.ts:17`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/IIndexHealth.ts#L17)

**Usage**

```ts
interface IndexHealthSnapshot
```

A single index's health snapshot. Implementers may add provider-specific fields via the `extras` bag without breaking the aggregator.

## Import

```ts
import type { IndexHealthSnapshot } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface IndexHealthSnapshot
```

## Public Members

<a id="member-name"></a>
- `name: string` — Stable, human-readable name e.g. 'tfidf', 'inverted', 'embedding'.
<a id="member-initialized"></a>
- `initialized: boolean` — Whether the index has been built / loaded and is ready to query.
<a id="member-documentcount"></a>
- `documentCount: number` — Number of documents currently indexed; -1 if unknown.
<a id="member-approxmemorybytes"></a>
- `approxMemoryBytes?: number` — Approximate in-memory footprint in bytes; omitted if unknown.
<a id="member-staleness"></a>
- `staleness?: "dirty" | "fresh" | "unknown"` — Whether the index is in sync with the underlying graph. `'fresh'` = up-to-date; `'dirty'` = pending writes / needs rebuild; `'unknown'` = implementer cannot determine.
<a id="member-warnings"></a>
- `warnings?: string[]` — Non-fatal warnings (e.g., 'no embedding provider configured').
<a id="member-extras"></a>
- `extras?: Record<string, unknown>` — Provider-specific extras (model name, tokenizer, etc.).

## See Also

[`IIndexHealth`](IIndexHealth.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`addToSetBucket`](addToSetBucket.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/IIndexHealth.ts#L17`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/IIndexHealth.ts#L17)

<!-- END GENERATED -->
