[MemoryJS Reference](../../index.md) / [agent](index.md) / skillDedupHash

# skillDedupHash

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/skills/skillRecordUtils.ts:25`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/skillRecordUtils.ts#L25)

**Usage**

```ts
skillDedupHash(name, body)
```

Dedup hash of a skill: SHA-256 of `name + '\0' + body`. The separator keeps `('ab', 'c')` and `('a', 'bc')` apart.

## Import

```ts
import { skillDedupHash } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** name - Skill name.
- **Param:** body - Skill body.
- **Returns:** Lower-case hex digest.

### TypeScript signatures

```ts
function skillDedupHash(name: string, body: string): string
```

## See Also

[`mintSkillId`](mintSkillId.md) · [`SKILL_KIND_VALUES`](SKILL_KIND_VALUES.md) · [`skillObservations`](skillObservations.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/skillRecordUtils.ts#L25`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/skillRecordUtils.ts#L25)

<!-- END GENERATED -->
