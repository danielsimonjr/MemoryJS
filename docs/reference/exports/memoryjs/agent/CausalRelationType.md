[MemoryJS Reference](../../index.md) / [agent](index.md) / CausalRelationType

# CausalRelationType

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/causal/CausalReasoner.ts:19`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/causal/CausalReasoner.ts#L19)

**Usage**

```ts
type CausalRelationType
```

Recognized causal relation types. Free-form `string` also accepted.

## Import

```ts
import type { CausalRelationType } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type CausalRelationType =
  | 'causes'
  | 'enables'
  | 'prevents'
  | 'precedes'
  | 'correlates'
  | (string & {});
```

## See Also

[`CausalChain`](CausalChain.md) · [`CausalCycle`](CausalCycle.md) · [`CausalReasoner`](CausalReasoner.md) · [`CausalReasonerConfig`](CausalReasonerConfig.md) · [`DEFAULT_CAUSAL_RELATION_TYPES`](DEFAULT_CAUSAL_RELATION_TYPES.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/causal/CausalReasoner.ts#L19`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/causal/CausalReasoner.ts#L19)

<!-- END GENERATED -->
