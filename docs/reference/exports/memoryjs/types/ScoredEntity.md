[MemoryJS Reference](../../index.md) / [types](index.md) / ScoredEntity

# ScoredEntity

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:883`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L883)

**Usage**

```ts
interface ScoredEntity
```

Entity with calculated salience score.

## Import

```ts
import type { ScoredEntity } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ScoredEntity
```

## Public Members

<a id="member-entity"></a>
- `entity: AgentEntity` — The entity being scored
<a id="member-saliencescore"></a>
- `salienceScore: number` — Overall salience score (0-1)
<a id="member-components"></a>
- `components: SalienceComponents` — Component breakdown

## Examples

**In[1]:=**
```ts
const scored = await engine.calculateSalience(entity, context);
console.log(`Score: ${scored.salienceScore}`);
console.log(`Recency: ${scored.components.recencyBoost}`);
```
*Not executed during generation.*

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L883`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L883)

<!-- END GENERATED -->
