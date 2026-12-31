[MemoryJS Reference](../../index.md) / [agent](index.md) / safeApplyOp

# safeApplyOp

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/knowledge/knowledgeRevision.ts:95`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/knowledgeRevision.ts#L95)

**Usage**

```ts
safeApplyOp(op, work, now, index)
```

{@link applyOp} that never throws: an exception from a malformed op becomes its rejection reason, so `applyRevision` keeps its never-throws contract.

## Import

```ts
import { safeApplyOp } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function safeApplyOp(op: RevisionOp, work: WorkState, now: string, index: number): string | undefined
```

## See Also

[`applyOp`](applyOp.md) · [`PlannedWrite`](PlannedWrite.md) · [`planWrites`](planWrites.md) · [`workFrom`](workFrom.md) · [`WorkState`](WorkState.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/knowledgeRevision.ts#L95`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/knowledgeRevision.ts#L95)

<!-- END GENERATED -->
