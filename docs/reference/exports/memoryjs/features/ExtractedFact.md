[MemoryJS Reference](../../index.md) / [features](index.md) / ExtractedFact

# ExtractedFact

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/FactExtractor.ts:16`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/FactExtractor.ts#L16)

**Usage**

```ts
interface ExtractedFact
```

A structured fact extracted from observation text.

## Import

```ts
import type { ExtractedFact } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ExtractedFact
```

## Public Members

<a id="member-subject"></a>
- `subject: string` — Normalized entity name (subject of the fact)
<a id="member-relation"></a>
- `relation: string` — Relation type (e.g., 'works_at', 'is_a', 'uses', 'prefers')
<a id="member-object"></a>
- `object: string` — Normalized entity/value name (object of the fact)
<a id="member-confidence"></a>
- `confidence: number` — Extraction confidence (0-1)
<a id="member-sourcetext"></a>
- `sourceText: string` — Original observation text the fact was extracted from

## See Also

[`FactExtractionOptions`](FactExtractionOptions.md) · [`FactExtractionResult`](FactExtractionResult.md) · [`FactExtractor`](FactExtractor.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/FactExtractor.ts#L16`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/FactExtractor.ts#L16)

<!-- END GENERATED -->
