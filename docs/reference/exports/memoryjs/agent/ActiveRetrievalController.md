[MemoryJS Reference](../../index.md) / [agent](index.md) / ActiveRetrievalController

# ActiveRetrievalController

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/retrieval/ActiveRetrievalController.ts:92`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/retrieval/ActiveRetrievalController.ts#L92)

**Usage**

```ts
new ActiveRetrievalController(rankedSearch, config?)
```

Decides whether to retrieve, then runs rounds of ranked search.

## Import

```ts
import { ActiveRetrievalController } from '@danielsimonjr/memoryjs';
```

## Details

- Each round expands the query with tokens from the previous results. The loop stops at the round limit or when coverage reaches the threshold.

### TypeScript signatures

```ts
class ActiveRetrievalController
new ActiveRetrievalController(rankedSearch: RankedSearch, config?: ActiveRetrievalConfig): ActiveRetrievalController
```

## Public Members

<a id="member-shouldretrieve"></a>
- `shouldRetrieve(context: RetrievalContext): RetrievalDecision` — Decide whether retrieval is worth the cost. Currently a simple heuristic: tokens(query) × resultsPerRound × maxRounds × constant. Returns `retrieve: false` when estimated cost > budget OR query is empty.
<a id="member-adaptiveretrieve"></a>
- `adaptiveRetrieve(context: RetrievalContext): Promise<AdaptiveResult>` — Run up to `maxRounds` of (search → score coverage → rewrite). Stops early when coverage hits `minCoverage` or no expansion tokens are available. Returns the highest-coverage round's results plus the full per-round trace.

## See Also

[`ActiveRetrievalConfig`](ActiveRetrievalConfig.md) · [`AdaptiveResult`](AdaptiveResult.md) · [`RetrievalContext`](RetrievalContext.md) · [`RetrievalDecision`](RetrievalDecision.md) · [`RetrievalRound`](RetrievalRound.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/retrieval/ActiveRetrievalController.ts#L92`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/retrieval/ActiveRetrievalController.ts#L92)

<!-- END GENERATED -->
