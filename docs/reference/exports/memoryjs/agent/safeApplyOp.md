[MemoryJS Reference](../../index.md) / [agent](index.md) / safeApplyOp

# safeApplyOp

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/knowledge/knowledgeRevision.ts:95`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/knowledgeRevision.ts#L95)

**Usage**

```ts
safeApplyOp(op, work, now, index)
```

applyOp that never throws: an exception from a malformed op becomes its rejection reason, so `applyRevision` keeps its never-throws contract.

## Import

```ts
import { safeApplyOp } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function safeApplyOp(op: RevisionOp, work: WorkState, now: string, index: number): string | undefined
```

## See Also

[`applyOp`](applyOp.md) · [`PlannedWrite`](PlannedWrite.md) · [`planWrites`](planWrites.md) · [`workFrom`](workFrom.md) · [`WorkState`](WorkState.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/knowledgeRevision.ts#L95`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/knowledgeRevision.ts#L95)

<!-- END GENERATED -->
