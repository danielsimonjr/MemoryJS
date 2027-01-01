[MemoryJS Reference](../../index.md) / [types](index.md) / ContextRetrievalOptions

# ContextRetrievalOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:2370`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L2370)

**Usage**

```ts
interface ContextRetrievalOptions
```

Options for retrieving memories within a token budget.

## Import

```ts
import type { ContextRetrievalOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ContextRetrievalOptions
```

## Public Members

<a id="member-maxtokens"></a>
- `maxTokens: number` — Maximum token budget for retrieved memories
<a id="member-context"></a>
- `context?: SalienceContext` — Salience context for relevance scoring
<a id="member-includeworkingmemory"></a>
- `includeWorkingMemory?: boolean` — Include working memory entities (default: true)
<a id="member-includeepisodicrecent"></a>
- `includeEpisodicRecent?: boolean` — Include recent episodic memories (default: true)
<a id="member-includesemanticrelevant"></a>
- `includeSemanticRelevant?: boolean` — Include semantically relevant memories (default: true)
<a id="member-mustinclude"></a>
- `mustInclude?: string[]` — Entity names that must be included regardless of budget
<a id="member-minsalience"></a>
- `minSalience?: number` — Minimum salience score to consider (default: 0)
<a id="member-profile"></a>
- `profile?: ContextProfile` — Context profile to tune retrieval strategy. Use 'auto' to infer from query text.
<a id="member-maxslots"></a>
- `maxSlots?: number` — Maximum number of memories, or no cap when unset. Must-include entities count against the cap but are never cut.
<a id="member-composehops"></a>
- `composeHops?: 0 | 1` — Hybrid search hop count. `1` adds the one-hop neighbors of the top hybrid results. Needs `context.queryText`, an attached hybrid search and a `GraphRankPrior`.
<a id="member-summarizeexcluded"></a>
- `summarizeExcluded?: boolean` — Summarize the memories retrieval excluded (budget, slot and low-salience cuts) into `ContextPackage.excludedSummary`. Off by default. Needs a summarizer attached with `ContextWindowManager.setSummarizer()`.

## Examples

**In[1]:=**
```ts
const options: ContextRetrievalOptions = {
  maxTokens: 4000,
  context: { currentTask: 'booking', queryText: 'hotel' },
  includeWorkingMemory: true,
  includeEpisodicRecent: true,
  mustInclude: ['user_preferences'],
};
```
*Not executed during generation.*

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L2370`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L2370)

<!-- END GENERATED -->
