[MemoryJS Reference](../../index.md) / [search](index.md) / SpellCheckerConfig

# SpellCheckerConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/SpellChecker.ts:24`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SpellChecker.ts#L24)

**Usage**

```ts
interface SpellCheckerConfig
```

Configuration for `SpellChecker`.

## Import

```ts
import type { SpellCheckerConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SpellCheckerConfig
```

## Public Members

<a id="member-ngramsize"></a>
- `ngramSize?: number` — N-gram size for the underlying index. Default 2 (bigrams) — gives enough overlap on short transpositions like "alcie" vs "alice" that trigrams miss. Levenshtein re-ranks the resulting candidates, so bigram noise doesn't hurt final ordering.
<a id="member-includetags"></a>
- `includeTags?: boolean` — Include tag values in the vocabulary. Default true.
<a id="member-includeentitynames"></a>
- `includeEntityNames?: boolean` — Include entity names in the vocabulary. Default true.
<a id="member-ngramthreshold"></a>
- `ngramThreshold?: number` — Pre-filter Jaccard threshold (looser than the final score). Default 0.1.

## See Also

[`SpellChecker`](SpellChecker.md) · [`SpellSuggestion`](SpellSuggestion.md) · [`SuggestOptions`](SuggestOptions.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/SpellChecker.ts#L24`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SpellChecker.ts#L24)

<!-- END GENERATED -->
