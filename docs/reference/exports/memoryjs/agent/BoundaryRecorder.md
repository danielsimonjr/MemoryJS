[MemoryJS Reference](../../index.md) / [agent](index.md) / BoundaryRecorder

# BoundaryRecorder

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/bootstrap/BoundaryRecorder.ts:101`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/BoundaryRecorder.ts#L101)

**Usage**

```ts
new BoundaryRecorder(deps)
```

Records and reads coverage of corpus regions.

## Import

```ts
import { BoundaryRecorder } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class BoundaryRecorder
new BoundaryRecorder(deps: BoundaryRecorderDeps): BoundaryRecorder
```

## Public Members

<a id="member-record"></a>
- `record(input: RecordCoverageInput): Promise<CoverageRecord>` — Record (or update) the coverage of one region.
<a id="member-recordfrommetadata"></a>
- `recordFromMetadata(sources: ReadonlyArray<{ ref: string; metadata?: Record<string, unknown>; }>, groupKey?: string, expectedRegions?: ExpectedRegion[]): Promise<CoverageRecord[]>` — Record one coverage entry per region from `metadata[groupKey]` counts. Status by count: no sources is `absent`; with an expected count, fewer than expected is `partial`; otherwise `present`. Regions named in `expectedRegions` but missing from the sources are recorded as `absent`.
<a id="member-lookup"></a>
- `lookup(region: string): CoverageRecord | undefined` — Coverage record of a region. On a storage that cannot load synchronously (JSONL segment mode, a file read by mmap) and has not loaded yet, this method throws `StorageNotLoadedError`: call `await storage.ensureLoaded()` first.
<a id="member-list"></a>
- `list(): Promise<CoverageRecord[]>` — All coverage records, sorted by region.
<a id="member-summaryforcontext"></a>
- `summaryForContext(budgetTokens?: number): Promise<string>` — Context text for solvers: one line per region, absent regions first.

## Examples

**In[1]:=**
```ts
const boundaries = new BoundaryRecorder({ storage });
await boundaries.recordFromMetadata(sources, 'group', ['invoices', { region: 'receipts', expected: 3 }]);
const text = await boundaries.summaryForContext();
```
*Not executed during generation.*

## See Also

[`BoundaryRecorderDeps`](BoundaryRecorderDeps.md) · [`coverageEntityName`](coverageEntityName.md) · [`DEFAULT_COVERAGE_BUDGET_TOKENS`](DEFAULT_COVERAGE_BUDGET_TOKENS.md) · [`ExpectedRegion`](ExpectedRegion.md) · [`RecordCoverageInput`](RecordCoverageInput.md) · [`summarizeCoverage`](summarizeCoverage.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/BoundaryRecorder.ts#L101`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/BoundaryRecorder.ts#L101)

<!-- END GENERATED -->
