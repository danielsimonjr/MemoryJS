[MemoryJS Reference](../../index.md) / [search](index.md) / PartialIndexAdvisor

# PartialIndexAdvisor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/PartialIndexAdvisor.ts:74`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/PartialIndexAdvisor.ts#L74)

**Usage**

```ts
new PartialIndexAdvisor(options?)
```

Per-pattern frequency tracker plus partial-index materialiser.

## Import

```ts
import { PartialIndexAdvisor } from '@danielsimonjr/memoryjs';
```

## Details

- **Deprecated:** See the module note. `MEMORY_SQLITE_AUTO_INDEX` no longer affects query plans; construct with `{ enabled }` only in tests. The advisor is in-memory only — the counts reset when the process restarts. That's intentional: persisting them would require touching the schema, and the advisor recovers within a few hundred queries on a warm-up.

### TypeScript signatures

```ts
class PartialIndexAdvisor
new PartialIndexAdvisor(options?: PartialIndexAdvisorOptions): PartialIndexAdvisor
```

## Public Members

<a id="member-enabled"></a>
- `readonly enabled: boolean` — Whether `MEMORY_SQLITE_AUTO_INDEX` was set at construction time. Both `record()` and `apply()` no-op when this is false, so callers can attach an advisor unconditionally.
<a id="member-record"></a>
- `record(observation: FilterObservation): void` — Record a single query's filter shape. No-op when disabled.
<a id="member-recommend"></a>
- `recommend(): IndexRecommendation[]` — Compute recommendations sorted by descending support. No-op when disabled. Capped at `maxIndexes` total.
<a id="member-apply"></a>
- `apply(db: SqliteDatabase): { created: number; dropped: number; }` — Apply recommendations: create any missing partial indexes, drop any advisor-managed indexes that no longer make the cut. Idempotent. No-op when disabled.
<a id="member-dropall"></a>
- `dropAll(db: SqliteDatabase): void` — Drop every advisor-managed index. Used during teardown so we don't leave orphaned `idx_advisor_*` indexes on the file across runs.
<a id="member-snapshot"></a>
- `snapshot(): { typeCounts: Record<string, number>; projectCounts: Record<string, number>; liveIndexes: string[]; }` — Read snapshot of advisor state — useful for `ctx.diagnostics()` and for tests asserting on observed counts.

## See Also

[`FilterObservation`](FilterObservation.md) · [`IndexRecommendation`](IndexRecommendation.md) · [`PartialIndexAdvisorOptions`](PartialIndexAdvisorOptions.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/PartialIndexAdvisor.ts#L74`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/PartialIndexAdvisor.ts#L74)

<!-- END GENERATED -->
