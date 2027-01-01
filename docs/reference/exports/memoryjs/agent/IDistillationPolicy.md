[MemoryJS Reference](../../index.md) / [agent](index.md) / IDistillationPolicy

# IDistillationPolicy

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/DistillationPolicy.ts:60`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DistillationPolicy.ts#L60)

**Usage**

```ts
interface IDistillationPolicy
```

Interface for custom distillation policies. Implement this to plug in domain-specific filtering logic.

## Import

```ts
import type { IDistillationPolicy } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface IDistillationPolicy
```

## Public Members

<a id="member-distill"></a>
- `distill(results: HybridSearchResult[], config: DistillationConfig): Promise<DistilledMemory[]>` — Distill a list of search results, returning scored+filtered memories. Must be pure (no side-effects on storage). Returns only kept memories (kept: true).

## See Also

[`CompositeDistillationPolicy`](CompositeDistillationPolicy.md) · [`DefaultDistillationPolicy`](DefaultDistillationPolicy.md) · [`DistillationConfig`](DistillationConfig.md) · [`DistilledMemory`](DistilledMemory.md) · [`NoOpDistillationPolicy`](NoOpDistillationPolicy.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DistillationPolicy.ts#L60`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DistillationPolicy.ts#L60)

<!-- END GENERATED -->
