[MemoryJS Reference](../../index.md) / [features](index.md) / ObservationNormalizer

# ObservationNormalizer

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/features/ObservationNormalizer.ts:72`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/ObservationNormalizer.ts#L72)

**Usage**

```ts
new ObservationNormalizer()
```

Observation Normalizer transforms observations to self-contained facts.

## Import

```ts
import { ObservationNormalizer } from '@danielsimonjr/memoryjs';
```

## Details

- Applies transformations: 1. Coreference resolution: 'He works' -> 'Alice works' 2. Temporal anchoring: 'yesterday' -> '2026-01-07' 3. Keyword extraction: Identifies important terms

### TypeScript signatures

```ts
class ObservationNormalizer
new ObservationNormalizer(): ObservationNormalizer
```

## Public Members

<a id="member-normalize"></a>
- `normalize(observation: string, entity: Entity, options?: NormalizationOptions): NormalizationResult` — Normalize an observation for an entity.
<a id="member-resolvecoreferences"></a>
- `resolveCoreferences(text: string, entity: Entity): { text: string; changed: boolean; }` — Resolve pronouns to entity name.
<a id="member-anchortimestamps"></a>
- `anchorTimestamps(text: string, referenceDate: Date): { text: string; changed: boolean; replacements: string[]; }` — Convert relative timestamps to absolute dates.
<a id="member-extractkeywords"></a>
- `extractKeywords(text: string): string[]` — Extract important keywords from text.
<a id="member-normalizeentity"></a>
- `normalizeEntity(entity: Entity, options?: NormalizationOptions): { entity: Entity; results: NormalizationResult[]; }` — Normalize all observations for an entity.

## Examples

**In[1]:=**
```ts
const normalizer = new ObservationNormalizer();
const result = normalizer.normalize(
  'He started the project yesterday',
  { name: 'Bob', entityType: 'person', observations: [] }
);
// result.normalized = 'Bob started the project on 2026-01-07'
```
*Not executed during generation.*

## See Also

[`NormalizationOptions`](NormalizationOptions.md) · [`NormalizationResult`](NormalizationResult.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/ObservationNormalizer.ts#L72`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/ObservationNormalizer.ts#L72)

<!-- END GENERATED -->
