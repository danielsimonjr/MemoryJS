[MemoryJS Reference](../../index.md) / [agent](index.md) / ImportanceScorer

# ImportanceScorer

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/ImportanceScorer.ts:26`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ImportanceScorer.ts#L26)

**Usage**

```ts
new ImportanceScorer(config)
```

Scores new content on the 0-10 importance scale.

## Import

```ts
import { ImportanceScorer } from '@danielsimonjr/memoryjs';
```

## Details

- The score combines log-scaled content length, domain keyword presence and token overlap with the query context or recent turns. The class keeps no state between calls.

## TypeScript Signatures

```ts
class ImportanceScorer
new ImportanceScorer(config?: ImportanceScorerConfig): ImportanceScorer
```

## Public Members

<a id="member-score"></a>
- `score(content: string, options?: ScoreOptions): number` — Score new content at creation time.  PRD MEM-02: "Auto-importance scoring evaluates: content length (log-scaled), domain keyword presence, query token overlap with recent turns" (PRD §8 line 409).  Returns integer in [0, 10] (memoryjs scale). PRD's narrower [1.0, 3.0] range is out of scope here; the Decay Extensions spec owns the mapping.

## See Also

[`ImportanceScorerConfig`](ImportanceScorerConfig.md) · [`ScoreOptions`](ScoreOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ImportanceScorer.ts#L26`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ImportanceScorer.ts#L26)

<!-- END GENERATED -->
