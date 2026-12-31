[MemoryJS Reference](../../index.md) / [agent](index.md) / planWrites

# planWrites

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/knowledge/knowledgeRevision.ts:280`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/knowledgeRevision.ts#L280)

**Usage**

```ts
planWrites(entities, work, now)
```

Diff the working state against live entities into a write plan. Records compared canonically, so unchanged entities are not rewritten.

## Import

```ts
import { planWrites } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function planWrites(entities: readonly Entity[], work: WorkState, now: string): PlannedWrite[]
```

## See Also

[`applyOp`](applyOp.md) · [`PlannedWrite`](PlannedWrite.md) · [`safeApplyOp`](safeApplyOp.md) · [`workFrom`](workFrom.md) · [`WorkState`](WorkState.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/knowledgeRevision.ts#L280`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/knowledgeRevision.ts#L280)

<!-- END GENERATED -->
