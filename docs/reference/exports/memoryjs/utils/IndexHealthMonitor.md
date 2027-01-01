[MemoryJS Reference](../../index.md) / [utils](index.md) / IndexHealthMonitor

# IndexHealthMonitor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/IndexHealthMonitor.ts:53`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/IndexHealthMonitor.ts#L53)

**Usage**

```ts
new IndexHealthMonitor(sources)
```

Collects health snapshots from configured index sources.

## Import

```ts
import { IndexHealthMonitor } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class IndexHealthMonitor
new IndexHealthMonitor(sources: IndexHealthSources): IndexHealthMonitor
```

## Public Members

<a id="member-report"></a>
- `report(): IndexHealthReport` — Produce a fresh aggregate report. Cheap — just reads existing in-memory state from each source. Safe to call from a hot path.

## Examples

**In[1]:=**
```ts
const monitor = new IndexHealthMonitor({
  rankedSearch: ctx.rankedSearch,
});
const report = monitor.report();
console.log(report.tfidf.documentCount);
```
*Not executed during generation.*

## See Also

[`IndexHealthReport`](IndexHealthReport.md) · [`IndexHealthSources`](IndexHealthSources.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/IndexHealthMonitor.ts#L53`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/IndexHealthMonitor.ts#L53)

<!-- END GENERATED -->
