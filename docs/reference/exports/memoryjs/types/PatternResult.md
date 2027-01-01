[MemoryJS Reference](../../index.md) / [types](index.md) / PatternResult

# PatternResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:2147`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L2147)

**Usage**

```ts
interface PatternResult
```

Result of pattern detection in observations.

## Import

```ts
import type { PatternResult } from '@danielsimonjr/memoryjs';
```

## Details

- Represents a detected template pattern with variable slots. Used for identifying recurring patterns and creating semantic memories.

### TypeScript signatures

```ts
interface PatternResult
```

## Public Members

<a id="member-pattern"></a>
- `pattern: string` — Template pattern with {X} variable slots (e.g., "User prefers {X}")
<a id="member-variables"></a>
- `variables: string[]` — Extracted variable values from matching observations
<a id="member-occurrences"></a>
- `occurrences: number` — Number of times pattern appeared
<a id="member-confidence"></a>
- `confidence: number` — Confidence score based on frequency (0-1)
<a id="member-sourceentities"></a>
- `sourceEntities: string[]` — Names of source entities that contain this pattern

## Examples

**In[1]:=**
```ts
const patterns = await pipeline.extractPatterns('preference');
for (const p of patterns) {
  console.log(`Pattern: ${p.pattern}`);
  console.log(`Variables: ${p.variables.join(', ')}`);
  console.log(`Confidence: ${p.confidence}`);
}
```
*Not executed during generation.*

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L2147`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L2147)

<!-- END GENERATED -->
