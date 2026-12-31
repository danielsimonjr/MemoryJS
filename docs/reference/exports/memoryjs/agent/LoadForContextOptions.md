[MemoryJS Reference](../../index.md) / [agent](index.md) / LoadForContextOptions

# LoadForContextOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/knowledge/KnowledgeRepository.ts:140`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/KnowledgeRepository.ts#L140)

**Usage**

```ts
interface LoadForContextOptions
```

Options for KnowledgeRepository.loadForContext.

## Import

```ts
import type { LoadForContextOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface LoadForContextOptions
```

## Public Members

<a id="member-role"></a>
- `role: InstructionSetRole` — Role whose instructions are rendered (`shared` sets are always included).
<a id="member-taskhint"></a>
- `taskHint: string` — Task description used for skill and failure retrieval.
<a id="member-budgettokens"></a>
- `budgetTokens?: number` — Token budget (default 4000).
<a id="member-multiplier"></a>
- `multiplier?: number` — Tokens per word (default 1.3).
<a id="member-sections"></a>
- `sections?: readonly ("failures" | "instructions" | "skills")[]` — Sections to load (default all). Omitted sections are not queried; skills are matched only when listed.
<a id="member-includeskillids"></a>
- `includeSkillIds?: readonly (string | SkillId)[]` — Skills loaded before lexical matches, regardless of score (budget still applies).
<a id="member-maxskills"></a>
- `maxSkills?: number` — Maximum skills considered (default 20).

## See Also

[`ApplyResult`](ApplyResult.md) · [`FailureLookupLike`](FailureLookupLike.md) · [`KnowledgeRepository`](KnowledgeRepository.md) · [`KnowledgeRepositoryOptions`](KnowledgeRepositoryOptions.md) · [`LearningLoadedKnowledge`](LearningLoadedKnowledge.md) · [`LoadedKnowledge`](LoadedKnowledge.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/KnowledgeRepository.ts#L140`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/KnowledgeRepository.ts#L140)

<!-- END GENERATED -->
