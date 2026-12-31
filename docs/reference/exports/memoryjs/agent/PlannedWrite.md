[MemoryJS Reference](../../index.md) / [agent](index.md) / PlannedWrite

# PlannedWrite

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/knowledge/knowledgeRevision.ts:35`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/knowledgeRevision.ts#L35)

**Usage**

```ts
type PlannedWrite
```

Pre-write plan entry; `origin` is the revision op index responsible for it.

## Import

```ts
import type { PlannedWrite } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type PlannedWrite =
  | { kind: 'create'; entity: Entity; origin: number }
  | { kind: 'update'; name: string; updates: Partial<Entity>; origin: number };
```

## See Also

[`applyOp`](applyOp.md) · [`planWrites`](planWrites.md) · [`safeApplyOp`](safeApplyOp.md) · [`workFrom`](workFrom.md) · [`WorkState`](WorkState.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/knowledgeRevision.ts#L35`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/knowledgeRevision.ts#L35)

<!-- END GENERATED -->
