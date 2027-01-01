[MemoryJS Reference](../../index.md) / [types](index.md) / ContextPackage

# ContextPackage

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:2437`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L2437)

**Usage**

```ts
interface ContextPackage
```

Result of context window memory retrieval.

## Import

```ts
import type { ContextPackage } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ContextPackage
```

## Public Members

<a id="member-memories"></a>
- `memories: AgentEntity[]` — Retrieved memory entities
<a id="member-totaltokens"></a>
- `totalTokens: number` — Total tokens used
<a id="member-sourcetokens"></a>
- `sourceTokens: number` — `totalTokens` plus the tokens of every excluded entity
<a id="member-compressionratio"></a>
- `compressionRatio: number` — `sourceTokens / totalTokens`; 1 when nothing is excluded
<a id="member-breakdown"></a>
- `breakdown: TokenBreakdown` — Token breakdown by memory type
<a id="member-excluded"></a>
- `excluded: ExcludedEntity[]` — Entities that didn't fit in budget
<a id="member-suggestions"></a>
- `suggestions: string[]` — Suggestions for additional retrieval if budget increases
<a id="member-excludedsummary"></a>
- `excludedSummary?: string` — One summary of the excluded entities. Set only when `summarizeExcluded` is on, a summarizer is attached and at least one excluded entity has observation text. Not counted in `totalTokens`.

## Examples

**In[1]:=**
```ts
const result: ContextPackage = {
  memories: [entity1, entity2],
  totalTokens: 3500,
  sourceTokens: 4300,
  compressionRatio: 1.23,
  breakdown: { working: 1000, episodic: 2000, semantic: 500, procedural: 0, mustInclude: 0 },
  excluded: [{ entity: entity3, reason: 'budget_exceeded', tokens: 800 }],
  suggestions: ['Consider retrieving user_history if more space available'],
};
```
*Not executed during generation.*

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L2437`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L2437)

<!-- END GENERATED -->
