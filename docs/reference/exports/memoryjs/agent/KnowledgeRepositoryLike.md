[MemoryJS Reference](../../index.md) / [agent](index.md) / KnowledgeRepositoryLike

# KnowledgeRepositoryLike

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/knowledgeContext.ts:17`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledgeContext.ts#L17)

**Usage**

```ts
type KnowledgeRepositoryLike
```

Structural view of a knowledge repository: only `loadForContext` is used.

## Import

```ts
import type { KnowledgeRepositoryLike } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type KnowledgeRepositoryLike = Pick<KnowledgeRepository, 'loadForContext'>;
```

## See Also

[`KnowledgeLayerBudgets`](KnowledgeLayerBudgets.md) · [`KnowledgeLayers`](KnowledgeLayers.md) · [`knowledgeLayersForWakeUp`](knowledgeLayersForWakeUp.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledgeContext.ts#L17`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledgeContext.ts#L17)

<!-- END GENERATED -->
