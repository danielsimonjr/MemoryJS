[MemoryJS Reference](../../index.md) / [agent](index.md) / applyOp

# applyOp

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/knowledge/knowledgeRevision.ts:116`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/knowledgeRevision.ts#L116)

**Usage**

```ts
applyOp(op, work, now, index)
```

Apply one revision op to the working state. Returns a rejection reason, or `undefined` on success. The caller writes nothing when any op rejects.

## Import

```ts
import { applyOp } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function applyOp(op: RevisionOp, work: WorkState, now: string, index: number): string | undefined
```

## See Also

[`PlannedWrite`](PlannedWrite.md) · [`planWrites`](planWrites.md) · [`safeApplyOp`](safeApplyOp.md) · [`workFrom`](workFrom.md) · [`WorkState`](WorkState.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/knowledgeRevision.ts#L116`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/knowledgeRevision.ts#L116)

<!-- END GENERATED -->
