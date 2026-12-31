[MemoryJS Reference](../../index.md) / [agent](index.md) / NoOpDistillationPolicy

# NoOpDistillationPolicy

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/DistillationPolicy.ts:78`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DistillationPolicy.ts#L78)

**Usage**

```ts
new NoOpDistillationPolicy()
```

Pass-through policy that keeps all memories unchanged. Used as the default when no distillation is configured.

## Import

```ts
import { NoOpDistillationPolicy } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class NoOpDistillationPolicy
new NoOpDistillationPolicy(): NoOpDistillationPolicy
```

## Public Members

<a id="member-distill"></a>
- `distill(results: HybridSearchResult[], _config: DistillationConfig): Promise<DistilledMemory[]>` — *Unverified: no doc comment*

## See Also

[`CompositeDistillationPolicy`](CompositeDistillationPolicy.md) · [`DefaultDistillationPolicy`](DefaultDistillationPolicy.md) · [`DistillationConfig`](DistillationConfig.md) · [`DistilledMemory`](DistilledMemory.md) · [`IDistillationPolicy`](IDistillationPolicy.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DistillationPolicy.ts#L78`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DistillationPolicy.ts#L78)

<!-- END GENERATED -->
