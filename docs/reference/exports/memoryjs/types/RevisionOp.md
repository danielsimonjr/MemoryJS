[MemoryJS Reference](../../index.md) / [types](index.md) / RevisionOp

# RevisionOp

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/skills.ts:131`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/skills.ts#L131)

**Usage**

```ts
type RevisionOp
```

A single edit inside a knowledge revision.

## Import

```ts
import type { RevisionOp } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type RevisionOp =
  | {
      /** Add a new skill. */
      op: 'skill.add';
      /** Skill content; identifiers and timestamps are assigned on apply. */
      skill: Omit<SkillRecord, 'id' | 'createdAt' | 'lastUpdatedAt' | 'stats' | 'retired'>;
    }
  | {
      /** Update fields of an existing skill. */
      op: 'skill.update';
      /** Target skill. */
      id: SkillId;
      /** Fields to overwrite. */
      patch: Partial<Pick<SkillRecord, 'body' | 'description' | 'scope' | 'uncertainty' | 'sources'>>;
    }
  | {
      /** Retire an existing skill (never deleted). */
      op: 'sk...
```

## See Also

[`CoverageEntity`](CoverageEntity.md) · [`CoverageRecord`](CoverageRecord.md) · [`InstructionSection`](InstructionSection.md) · [`InstructionSetEntity`](InstructionSetEntity.md) · [`InstructionSetRecord`](InstructionSetRecord.md) · [`InstructionSetRole`](InstructionSetRole.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/skills.ts#L131`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/skills.ts#L131)

<!-- END GENERATED -->
