[MemoryJS Reference](../../index.md) / [utils](index.md) / IndexHealthReport

# IndexHealthReport

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/IndexHealthMonitor.ts:21`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/IndexHealthMonitor.ts#L21)

**Usage**

```ts
interface IndexHealthReport
```

Aggregate health report covering every index `ManagerContext` knows about.

## Import

```ts
import type { IndexHealthReport } from '@danielsimonjr/memoryjs';
```

## Details

- The shape is intentionally permissive — additional fields may be added without breaking callers as new indexes come online.

### TypeScript signatures

```ts
interface IndexHealthReport
```

## Public Members

<a id="member-tfidf"></a>
- `tfidf: IndexHealthSnapshot` — TF-IDF index health (always present; warnings if disabled).
<a id="member-embedding"></a>
- `embedding?: IndexHealthSnapshot` — Embedding subsystem health (omitted when no provider configured).
<a id="member-generatedat"></a>
- `generatedAt: string` — ISO timestamp of when the report was generated.

## See Also

[`IndexHealthMonitor`](IndexHealthMonitor.md) · [`IndexHealthSources`](IndexHealthSources.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/IndexHealthMonitor.ts#L21`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/IndexHealthMonitor.ts#L21)

<!-- END GENERATED -->
