[MemoryJS Reference](../../index.md) / [types](index.md) / ConsolidateOptions

# ConsolidateOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:2063`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L2063)

**Usage**

```ts
interface ConsolidateOptions
```

Options for memory consolidation operations.

## Import

```ts
import type { ConsolidateOptions } from '@danielsimonjr/memoryjs';
```

## Details

- Controls how working memories are transformed and promoted to long-term storage.

## TypeScript Signatures

```ts
interface ConsolidateOptions
```

## Public Members

<a id="member-summarize"></a>
- `summarize?: boolean` — Enable observation summarization (default: true)
<a id="member-extractpatterns"></a>
- `extractPatterns?: boolean` — Enable pattern extraction (default: true)
<a id="member-minconfidence"></a>
- `minConfidence?: number` — Minimum confidence for promotion (0-1, default: 0.7)
<a id="member-minconfirmations"></a>
- `minConfirmations?: number` — Minimum confirmation count for promotion (default: 2)
<a id="member-preserveoriginals"></a>
- `preserveOriginals?: boolean` — Keep original working memories after promotion (default: false)
<a id="member-targettype"></a>
- `targetType?: "semantic" | "working" | "episodic" | "procedural" | "prospective" | "failure" | "plan" | "reflection" | "heuristic" | "exclusion" | "decision" | "project_context" | "tool_affordance" | ... 7 more ...` — Target memory type for promotion (default: 'episodic')

## Examples

**In[1]:=**
```ts
const options: ConsolidateOptions = {
  summarize: true,
  extractPatterns: true,
  minConfidence: 0.8,
  minConfirmations: 3,
};
```
*Not executed during generation.*

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L2063`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L2063)

<!-- END GENERATED -->
