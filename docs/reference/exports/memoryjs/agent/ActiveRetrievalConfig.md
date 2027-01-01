[MemoryJS Reference](../../index.md) / [agent](index.md) / ActiveRetrievalConfig

# ActiveRetrievalConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/retrieval/ActiveRetrievalController.ts:68`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/retrieval/ActiveRetrievalController.ts#L68)

**Usage**

```ts
interface ActiveRetrievalConfig
```

Options for ActiveRetrievalController.

## Import

```ts
import type { ActiveRetrievalConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ActiveRetrievalConfig
```

## Public Members

<a id="member-maxrounds"></a>
- `maxRounds?: number` — Max retrieval rounds. Default 3.
<a id="member-mincoverage"></a>
- `minCoverage?: number` — Coverage threshold; rounds stop early when reached. Default 0.6.
<a id="member-resultsperround"></a>
- `resultsPerRound?: number` — Per-round result limit. Default 10.
<a id="member-costthreshold"></a>
- `costThreshold?: number` — Cost-budget cutoff for `shouldRetrieve`, in tokens. The default is the fixed retrieval cost (`resultsPerRound` x `maxRounds` x 50) plus 1000 tokens of query headroom, so the default grants a query of up to 200 tokens. An explicit value is used as given.
<a id="member-expansionlimit"></a>
- `expansionLimit?: number` — How many tokens to add per round via `QueryRewriter`. Default 3.

## See Also

[`ActiveRetrievalController`](ActiveRetrievalController.md) · [`AdaptiveResult`](AdaptiveResult.md) · [`RetrievalContext`](RetrievalContext.md) · [`RetrievalDecision`](RetrievalDecision.md) · [`RetrievalRound`](RetrievalRound.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/retrieval/ActiveRetrievalController.ts#L68`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/retrieval/ActiveRetrievalController.ts#L68)

<!-- END GENERATED -->
