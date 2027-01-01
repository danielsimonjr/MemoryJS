[MemoryJS Reference](../../index.md) / [agent](index.md) / CausalRelationType

# CausalRelationType

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/causal/CausalReasoner.ts:19`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/causal/CausalReasoner.ts#L19)

**Usage**

```ts
type CausalRelationType
```

Recognized causal relation types. Free-form `string` also accepted.

## Import

```ts
import type { CausalRelationType } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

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
- Source [`src/agent/causal/CausalReasoner.ts#L19`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/causal/CausalReasoner.ts#L19)

<!-- END GENERATED -->
