[MemoryJS Reference](../../index.md) / [agent](index.md) / BootstrapperDeps

# BootstrapperDeps

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/bootstrap/Bootstrapper.ts:49`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/Bootstrapper.ts#L49)

**Usage**

```ts
interface BootstrapperDeps
```

Dependencies of {@link Bootstrapper}.

## Import

```ts
import type { BootstrapperDeps } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface BootstrapperDeps
```

## Public Members

<a id="member-storage"></a>
- `storage: IGraphStorage` — Storage that holds the corpus entities and the knowledge repository.
<a id="member-entitymanager"></a>
- `entityManager?: EntityManager` — Write path (pass `ctx.entityManager` for governance).
<a id="member-relationmanager"></a>
- `relationManager?: RelationManager` — Relation path.
<a id="member-skills"></a>
- `skills: SkillManager` — Skill registry (notes are written here; the default learner edits it).
<a id="member-repository"></a>
- `repository: KnowledgeRepository` — Knowledge repository that takes the `bootstrap` snapshot.
<a id="member-summarizer"></a>
- `summarizer?: SummarizationService` — Summariser for the map (default heuristic).
<a id="member-keywords"></a>
- `keywords?: KeywordExtractor` — Keyword extractor for the map.
<a id="member-llmprovider"></a>
- `llmProvider?: PGCompletionProvider` — Optional LLM used by every stage that accepts one.
<a id="member-learner"></a>
- `learner?: BootstrapLearner` — Learner to use instead of the default `LeafLearner` (tests).

## See Also

[`BootstrapLearner`](BootstrapLearner.md) · [`Bootstrapper`](Bootstrapper.md) · [`BootstrapResult`](BootstrapResult.md) · [`BootstrapRunInput`](BootstrapRunInput.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/Bootstrapper.ts#L49`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/Bootstrapper.ts#L49)

<!-- END GENERATED -->
