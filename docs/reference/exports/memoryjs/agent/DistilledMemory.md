[MemoryJS Reference](../../index.md) / [agent](index.md) / DistilledMemory

# DistilledMemory

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/DistillationPolicy.ts:22`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DistillationPolicy.ts#L22)

**Usage**

```ts
interface DistilledMemory
```

A single scored memory after distillation.

## Import

```ts
import type { DistilledMemory } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface DistilledMemory
```

## Public Members

<a id="member-entity"></a>
- `entity: Entity` — *Unverified: no doc comment*
<a id="member-rawscore"></a>
- `rawScore: number` — Original hybrid search score (combined), or 0 if not from hybrid search
<a id="member-distilledscore"></a>
- `distilledScore: number` — Post-distillation relevance score (0-1)
<a id="member-reason"></a>
- `reason: string` — Human-readable reason this memory was kept or filtered
<a id="member-kept"></a>
- `kept: boolean` — Whether it survived distillation (filtered items are excluded, not returned with kept: false)

## See Also

[`CompositeDistillationPolicy`](CompositeDistillationPolicy.md) · [`DefaultDistillationPolicy`](DefaultDistillationPolicy.md) · [`DistillationConfig`](DistillationConfig.md) · [`IDistillationPolicy`](IDistillationPolicy.md) · [`NoOpDistillationPolicy`](NoOpDistillationPolicy.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DistillationPolicy.ts#L22`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DistillationPolicy.ts#L22)

<!-- END GENERATED -->
