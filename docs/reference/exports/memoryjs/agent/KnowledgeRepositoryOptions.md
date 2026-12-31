[MemoryJS Reference](../../index.md) / [agent](index.md) / KnowledgeRepositoryOptions

# KnowledgeRepositoryOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/knowledge/KnowledgeRepository.ts:109`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/KnowledgeRepository.ts#L109)

**Usage**

```ts
interface KnowledgeRepositoryOptions
```

Dependencies of a KnowledgeRepository.

## Import

```ts
import type { KnowledgeRepositoryOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface KnowledgeRepositoryOptions
```

## Public Members

<a id="member-storage"></a>
- `storage: IGraphStorage` — Storage backend holding `K`.
<a id="member-instructionsets"></a>
- `instructionSets: InstructionSetManager` — Instruction-set manager (used for `render` in `loadForContext`).
<a id="member-skills"></a>
- `skills: SkillManagerLike` — Skill manager (RS-2).
<a id="member-failures"></a>
- `failures: FailureLookupLike` — Failure lookup (`FailureManager`).
<a id="member-entitymanager"></a>
- `entityManager?: EntityManager` — Snapshot write path (pass `ctx.entityManager` for governance). Defaults to a plain `EntityManager`.
<a id="member-governancehooks"></a>
- `governanceHooks?: GovernanceHooks` — Governance hooks that the batch of `applyRevision` obeys (`ctx.knowledgeRepository` passes the hooks of the context). Without hooks no policy is checked.

## See Also

[`ApplyResult`](ApplyResult.md) · [`FailureLookupLike`](FailureLookupLike.md) · [`KnowledgeRepository`](KnowledgeRepository.md) · [`LearningLoadedKnowledge`](LearningLoadedKnowledge.md) · [`LoadedKnowledge`](LoadedKnowledge.md) · [`LoadForContextOptions`](LoadForContextOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/KnowledgeRepository.ts#L109`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/KnowledgeRepository.ts#L109)

<!-- END GENERATED -->
