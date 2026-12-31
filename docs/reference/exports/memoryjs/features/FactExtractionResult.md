[MemoryJS Reference](../../index.md) / [features](index.md) / FactExtractionResult

# FactExtractionResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/FactExtractor.ts:48`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/FactExtractor.ts#L48)

**Usage**

```ts
interface FactExtractionResult
```

Result of extracting and persisting facts.

## Import

```ts
import type { FactExtractionResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface FactExtractionResult
```

## Public Members

<a id="member-facts"></a>
- `facts: ExtractedFact[]` — All extracted facts (after filtering by minConfidence)
<a id="member-entitiescreated"></a>
- `entitiesCreated: string[]` — Names of entities that were created
<a id="member-relationscreated"></a>
- `relationsCreated: number` — Number of relations created

## See Also

[`ExtractedFact`](ExtractedFact.md) · [`FactExtractionOptions`](FactExtractionOptions.md) · [`FactExtractor`](FactExtractor.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/FactExtractor.ts#L48`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/FactExtractor.ts#L48)

<!-- END GENERATED -->
