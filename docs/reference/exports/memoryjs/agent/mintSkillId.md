[MemoryJS Reference](../../index.md) / [agent](index.md) / mintSkillId

# mintSkillId

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/skills/skillRecordUtils.ts:35`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/skills/skillRecordUtils.ts#L35)

**Usage**

```ts
mintSkillId(name)
```

Mint a skill id `skill-<slug>-<8 hex>`.

## Import

```ts
import { mintSkillId } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** name - Skill name the slug is derived from.
- **Returns:** A fresh skill id.

## TypeScript Signatures

```ts
function mintSkillId(name: string): SkillId
```

## See Also

[`SKILL_KIND_VALUES`](SKILL_KIND_VALUES.md) · [`skillDedupHash`](skillDedupHash.md) · [`skillObservations`](skillObservations.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/skillRecordUtils.ts#L35`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/skills/skillRecordUtils.ts#L35)

<!-- END GENERATED -->
