[MemoryJS Reference](../../index.md) / [features](index.md) / FactExtractor

# FactExtractor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/features/FactExtractor.ts:94`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/FactExtractor.ts#L94)

**Usage**

```ts
new FactExtractor(entityManager?, relationManager?)
```

Fact Extractor extracts structured facts from observation text.

## Import

```ts
import { FactExtractor } from '@danielsimonjr/memoryjs';
```

## Details

- Uses rule-based pattern matching to identify subject-relation-object triples. Can optionally persist extracted facts as entities and relations in the knowledge graph.

### TypeScript signatures

```ts
class FactExtractor
new FactExtractor(entityManager?: EntityManager, relationManager?: RelationManager): FactExtractor
```

## Public Members

<a id="member-extract"></a>
- `extract(text: string, options?: FactExtractionOptions): ExtractedFact[]` — Extract facts from text using rule-based patterns.
<a id="member-extractandpersist"></a>
- `extractAndPersist(_entityName: string, observations: string[], options?: FactExtractionOptions): Promise<FactExtractionResult>` — Extract facts from observations and persist them to the knowledge graph.
<a id="member-normalizename"></a>
- `normalizeName(name: string): string` — Normalize an entity name. - Convert to lowercase - Strip common titles (Dr., Mr., Mrs., Ms., Prof., Sr., Jr.) - Trim whitespace - Collapse multiple spaces

## Examples

**In[1]:=**
```ts
const extractor = new FactExtractor();
const facts = extractor.extract('Alice works at Google');
// [{ subject: 'alice', relation: 'works_at', object: 'google', confidence: 0.9, sourceText: '...' }]
```
*Not executed during generation.*

**In[2]:=**
```ts
// With persistence
const extractor = new FactExtractor(entityManager, relationManager);
const result = await extractor.extractAndPersist('Alice', ['Alice works at Google']);
// result.relationsCreated === 1
```
*Not executed during generation.*

## See Also

[`ExtractedFact`](ExtractedFact.md) · [`FactExtractionOptions`](FactExtractionOptions.md) · [`FactExtractionResult`](FactExtractionResult.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/FactExtractor.ts#L94`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/FactExtractor.ts#L94)

<!-- END GENERATED -->
