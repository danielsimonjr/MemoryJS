[MemoryJS Reference](../../index.md) / [types](index.md) / ConsolidationResult

# ConsolidationResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:2090`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L2090)

**Usage**

```ts
interface ConsolidationResult
```

Result of a consolidation operation.

## Import

```ts
import type { ConsolidationResult } from '@danielsimonjr/memoryjs';
```

## Details

- Provides detailed statistics about what was processed and any errors encountered.

### TypeScript signatures

```ts
interface ConsolidationResult
```

## Public Members

<a id="member-memoriesprocessed"></a>
- `memoriesProcessed: number` — Total memories processed
<a id="member-memoriespromoted"></a>
- `memoriesPromoted: number` — Memories successfully promoted to long-term
<a id="member-memoriesmerged"></a>
- `memoriesMerged: number` — Memories merged with existing entities
<a id="member-patternsextracted"></a>
- `patternsExtracted: number` — Patterns extracted from observations
<a id="member-summariescreated"></a>
- `summariesCreated: number` — Summary observations created
<a id="member-errors"></a>
- `errors: string[]` — Error messages encountered

## Examples

**In[1]:=**
```ts
const result = await pipeline.consolidateSession('session_1');
console.log(`Promoted ${result.memoriesPromoted} of ${result.memoriesProcessed}`);
```
*Not executed during generation.*

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L2090`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L2090)

<!-- END GENERATED -->
