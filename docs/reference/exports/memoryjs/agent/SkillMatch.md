[MemoryJS Reference](../../index.md) / [agent](index.md) / SkillMatch

# SkillMatch

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/skills/SkillManager.ts:80`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/skills/SkillManager.ts#L80)

**Usage**

```ts
interface SkillMatch
```

Result of {@link SkillManager.match}.

## Import

```ts
import type { SkillMatch } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface SkillMatch
```

## Public Members

<a id="member-skill"></a>
- `skill: SkillRecord` — Matched skill.
<a id="member-score"></a>
- `score: number` — Score in [0, 1]; higher is better.
<a id="member-matched"></a>
- `matched: string[]` — Tokens shared by the hint and the skill's searchable text, sorted.

## See Also

[`AddSkillInput`](AddSkillInput.md) · [`SkillContextOptions`](SkillContextOptions.md) · [`SkillListOptions`](SkillListOptions.md) · [`SkillManager`](SkillManager.md) · [`SkillMatchOptions`](SkillMatchOptions.md) · [`SkillOutcome`](SkillOutcome.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/SkillManager.ts#L80`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/skills/SkillManager.ts#L80)

<!-- END GENERATED -->
