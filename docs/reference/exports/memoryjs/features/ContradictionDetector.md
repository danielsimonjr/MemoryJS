[MemoryJS Reference](../../index.md) / [features](index.md) / ContradictionDetector

# ContradictionDetector

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/features/ContradictionDetector.ts:51`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/ContradictionDetector.ts#L51)

**Usage**

```ts
new ContradictionDetector(semanticSearch, threshold?)
```

Finds new observations that contradict existing observations on an entity.

## Import

```ts
import { ContradictionDetector } from '@danielsimonjr/memoryjs';
```

## Details

- A contradiction is a pair with a cosine similarity at or above the threshold (default 0.85) that is not an exact text match.

### TypeScript signatures

```ts
class ContradictionDetector
new ContradictionDetector(semanticSearch: SemanticSearch, threshold?: number): ContradictionDetector
```

## Public Members

<a id="member-detect"></a>
- `detect(entity: Entity, newObservations: string[]): Promise<Contradiction[]>` — Check if any new observation contradicts an existing observation on the entity. Contradiction = high semantic similarity but not exact match. Two facts about the same subject with different values (e.g. "Lives in NYC" vs "Lives in SF") will be semantically close but textually different.
<a id="member-supersede"></a>
- `supersede(oldEntity: Entity, newObservations: string[], entityManager: EntityManager, options?: SupersedeOptions): Promise<Entity>` — Create a new version of an entity that supersedes the old one. The old entity gets isLatest=false and supersededBy=newName. The new entity becomes the latest in the chain.

## See Also

[`Contradiction`](Contradiction.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md) · [`AmrBatchResult`](AmrBatchResult.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/ContradictionDetector.ts#L51`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/ContradictionDetector.ts#L51)

<!-- END GENERATED -->
