[MemoryJS Reference](../../index.md) / [features](index.md) / FactExtractionOptions

# FactExtractionOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/FactExtractor.ts:32`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/FactExtractor.ts#L32)

**Usage**

```ts
interface FactExtractionOptions
```

Options for fact extraction.

## Import

```ts
import type { FactExtractionOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface FactExtractionOptions
```

## Public Members

<a id="member-mode"></a>
- `mode?: "rule"` — Extraction mode (only 'rule' supported for now)
<a id="member-minconfidence"></a>
- `minConfidence?: number` — Minimum confidence to keep (default: 0.5)
<a id="member-normalizenames"></a>
- `normalizeNames?: boolean` — Lowercase + strip titles (default: true)
<a id="member-createentities"></a>
- `createEntities?: boolean` — Auto-create extracted entities (default: false)
<a id="member-createrelations"></a>
- `createRelations?: boolean` — Auto-create extracted relations (default: true)

## See Also

[`ExtractedFact`](ExtractedFact.md) · [`FactExtractionResult`](FactExtractionResult.md) · [`FactExtractor`](FactExtractor.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/FactExtractor.ts#L32`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/FactExtractor.ts#L32)

<!-- END GENERATED -->
