[MemoryJS Reference](../../index.md) / [agent](index.md) / workFrom

# workFrom

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/knowledge/knowledgeRevision.ts:52`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/knowledgeRevision.ts#L52)

**Usage**

```ts
workFrom(live)
```

Working copy of the live payload.

## Import

```ts
import { workFrom } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function workFrom(live: { instructionSets: InstructionSetRecord[]; skills: SkillRecord[]; }): WorkState
```

## See Also

[`applyOp`](applyOp.md) · [`PlannedWrite`](PlannedWrite.md) · [`planWrites`](planWrites.md) · [`safeApplyOp`](safeApplyOp.md) · [`WorkState`](WorkState.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/knowledgeRevision.ts#L52`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/knowledgeRevision.ts#L52)

<!-- END GENERATED -->
