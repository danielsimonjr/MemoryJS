[MemoryJS Reference](../../index.md) / [agent](index.md) / SkillContextOptions

# SkillContextOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/skills/SkillManager.ts:105`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillManager.ts#L105)

**Usage**

```ts
interface SkillContextOptions
```

Options for SkillManager.loadForContext.

## Import

```ts
import type { SkillContextOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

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
- Source [`src/agent/skills/SkillManager.ts#L105`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillManager.ts#L105)

<!-- END GENERATED -->
