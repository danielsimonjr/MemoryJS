[MemoryJS Reference](../../index.md) / [agent](index.md) / NoOpDistillationPolicy

# NoOpDistillationPolicy

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/DistillationPolicy.ts:78`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/DistillationPolicy.ts#L78)

**Usage**

```ts
new NoOpDistillationPolicy()
```

Pass-through policy that keeps all memories unchanged. Used as the default when no distillation is configured.

## Import

```ts
import { NoOpDistillationPolicy } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class NoOpDistillationPolicy
new NoOpDistillationPolicy(): NoOpDistillationPolicy
```

## Public Members

<a id="member-distill"></a>
- `distill(results: HybridSearchResult[], _config: DistillationConfig): Promise<DistilledMemory[]>` — Distill a list of search results, returning scored+filtered memories. Must be pure (no side-effects on storage). Returns only kept memories (kept: true).

## See Also

[`CompositeDistillationPolicy`](CompositeDistillationPolicy.md) · [`DefaultDistillationPolicy`](DefaultDistillationPolicy.md) · [`DistillationConfig`](DistillationConfig.md) · [`DistilledMemory`](DistilledMemory.md) · [`IDistillationPolicy`](IDistillationPolicy.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DistillationPolicy.ts#L78`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/DistillationPolicy.ts#L78)

<!-- END GENERATED -->
