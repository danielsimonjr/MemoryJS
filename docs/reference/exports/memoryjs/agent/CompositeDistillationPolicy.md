[MemoryJS Reference](../../index.md) / [agent](index.md) / CompositeDistillationPolicy

# CompositeDistillationPolicy

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/DistillationPolicy.ts:296`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DistillationPolicy.ts#L296)

**Usage**

```ts
new CompositeDistillationPolicy(policies)
```

Chains multiple distillation policies in sequence. Each policy receives the output of the previous one. The final result is the set of memories that survived all policies.

## Import

```ts
import { CompositeDistillationPolicy } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class CompositeDistillationPolicy
new CompositeDistillationPolicy(policies: IDistillationPolicy[]): CompositeDistillationPolicy
```

## Public Members

<a id="member-distill"></a>
- `distill(results: HybridSearchResult[], config: DistillationConfig): Promise<DistilledMemory[]>` — *Unverified: no doc comment*
<a id="member-policycount"></a>
- `policyCount: number` — Get number of policies in the chain.

## Examples

**In[1]:=**
```ts
const pipeline = new CompositeDistillationPolicy([
  new DefaultDistillationPolicy(),
  new CustomDomainPolicy(),
]);
const kept = await pipeline.distill(results, config);
```
*Not executed during generation.*

## See Also

[`DefaultDistillationPolicy`](DefaultDistillationPolicy.md) · [`DistillationConfig`](DistillationConfig.md) · [`DistilledMemory`](DistilledMemory.md) · [`IDistillationPolicy`](IDistillationPolicy.md) · [`NoOpDistillationPolicy`](NoOpDistillationPolicy.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DistillationPolicy.ts#L296`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DistillationPolicy.ts#L296)

<!-- END GENERATED -->
