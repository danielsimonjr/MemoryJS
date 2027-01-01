[MemoryJS Reference](../../index.md) / [features](index.md) / KeywordExtractor

# KeywordExtractor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/features/KeywordExtractor.ts:35`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/KeywordExtractor.ts#L35)

**Usage**

```ts
new KeywordExtractor()
```

Keyword Extractor extracts and scores keywords from text.

## Import

```ts
import { KeywordExtractor } from '@danielsimonjr/memoryjs';
```

## Details

- Features:
- Position-based scoring (earlier = more important)
- Domain-specific keyword boosting
- Length-based scoring (longer words often more specific)
- Stopword filtering

### TypeScript signatures

```ts
class KeywordExtractor
new KeywordExtractor(): KeywordExtractor
```

## Public Members

<a id="member-extract"></a>
- `extract(text: string): ScoredKeyword[]` — Extract keywords with scores from text.
<a id="member-extracttop"></a>
- `extractTop(text: string, n: number): string[]` — Extract top N keywords.
<a id="member-adddomainboost"></a>
- `addDomainBoost(keyword: string, boost: number): void` — Add custom domain boost for a keyword.
<a id="member-removedomainboost"></a>
- `removeDomainBoost(keyword: string): boolean` — Remove a domain boost.
<a id="member-getdomainboosts"></a>
- `getDomainBoosts(): Map<string, number>` — Get all domain boosts.

## Examples

**In[1]:=**
```ts
const extractor = new KeywordExtractor();
const keywords = extractor.extract('The software project was completed on time');
// Returns scored keywords sorted by importance
```
*Not executed during generation.*

## See Also

[`ScoredKeyword`](ScoredKeyword.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md) · [`AmrBatchResult`](AmrBatchResult.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/KeywordExtractor.ts#L35`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/KeywordExtractor.ts#L35)

<!-- END GENERATED -->
