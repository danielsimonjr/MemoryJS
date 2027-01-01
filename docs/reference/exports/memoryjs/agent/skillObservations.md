[MemoryJS Reference](../../index.md) / [agent](index.md) / skillObservations

# skillObservations

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/skills/skillRecordUtils.ts:46`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/skillRecordUtils.ts#L46)

**Usage**

```ts
skillObservations(record)
```

Searchable observations for a skill entity (name, kind, scope, description).

## Import

```ts
import { skillObservations } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** record - Skill record.
- **Returns:** Observation strings.

### TypeScript signatures

```ts
function skillObservations(record: SkillRecord): string[]
```

## See Also

[`mintSkillId`](mintSkillId.md) · [`SKILL_KIND_VALUES`](SKILL_KIND_VALUES.md) · [`skillDedupHash`](skillDedupHash.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/skillRecordUtils.ts#L46`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/skillRecordUtils.ts#L46)

<!-- END GENERATED -->
