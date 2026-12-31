[MemoryJS Reference](../../index.md) / [agent](index.md) / SkillContextOptions

# SkillContextOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/skills/SkillManager.ts:105`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/skills/SkillManager.ts#L105)

**Usage**

```ts
interface SkillContextOptions
```

Options for {@link SkillManager.loadForContext}.

## Import

```ts
import type { SkillContextOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface SkillContextOptions
```

## Public Members

<a id="member-budgettokens"></a>
- `budgetTokens: number` — Token budget for the whole Markdown block.
<a id="member-multiplier"></a>
- `multiplier?: number` — Tokens per word (default `MEMORY_CONTEXT_TOKEN_MULTIPLIER`, else 1.3).

## See Also

[`AddSkillInput`](AddSkillInput.md) · [`SkillListOptions`](SkillListOptions.md) · [`SkillManager`](SkillManager.md) · [`SkillMatch`](SkillMatch.md) · [`SkillMatchOptions`](SkillMatchOptions.md) · [`SkillOutcome`](SkillOutcome.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/SkillManager.ts#L105`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/skills/SkillManager.ts#L105)

<!-- END GENERATED -->
