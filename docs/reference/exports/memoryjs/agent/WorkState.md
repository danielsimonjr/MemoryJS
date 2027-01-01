[MemoryJS Reference](../../index.md) / [agent](index.md) / WorkState

# WorkState

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/knowledge/knowledgeRevision.ts:40`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/knowledgeRevision.ts#L40)

**Usage**

```ts
interface WorkState
```

Mutable working copy of `K` used while a revision is validated.

## Import

```ts
import type { WorkState } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface WorkState
```

## Public Members

<a id="member-sets"></a>
- `sets: Map<string, InstructionSetRecord>` — Instruction sets by id.
<a id="member-skills"></a>
- `skills: Map<string, SkillRecord>` — Skills by id (retired skills included).
<a id="member-creates"></a>
- `creates: { entity: Entity; origin: number; }[]` — Entities to create (heuristics, reflections).
<a id="member-touched"></a>
- `touched: Map<string, number>` — Op index that last touched each id.

## See Also

[`applyOp`](applyOp.md) · [`PlannedWrite`](PlannedWrite.md) · [`planWrites`](planWrites.md) · [`safeApplyOp`](safeApplyOp.md) · [`workFrom`](workFrom.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/knowledgeRevision.ts#L40`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/knowledgeRevision.ts#L40)

<!-- END GENERATED -->
