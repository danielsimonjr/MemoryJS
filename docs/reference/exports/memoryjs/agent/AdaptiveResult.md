[MemoryJS Reference](../../index.md) / [agent](index.md) / AdaptiveResult

# AdaptiveResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/retrieval/ActiveRetrievalController.ts:58`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/retrieval/ActiveRetrievalController.ts#L58)

**Usage**

```ts
interface AdaptiveResult
```

Final result of `adaptiveRetrieve`.

## Import

```ts
import type { AdaptiveResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AdaptiveResult
```

## Public Members

<a id="member-bestresults"></a>
- `bestResults: SearchResult[]` — Highest-coverage round's results.
<a id="member-bestcoverage"></a>
- `bestCoverage: number` — Coverage of `bestResults`.
<a id="member-rounds"></a>
- `rounds: RetrievalRound[]` — All rounds executed (for trace).

## See Also

[`ActiveRetrievalConfig`](ActiveRetrievalConfig.md) · [`ActiveRetrievalController`](ActiveRetrievalController.md) · [`RetrievalContext`](RetrievalContext.md) · [`RetrievalDecision`](RetrievalDecision.md) · [`RetrievalRound`](RetrievalRound.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/retrieval/ActiveRetrievalController.ts#L58`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/retrieval/ActiveRetrievalController.ts#L58)

<!-- END GENERATED -->
