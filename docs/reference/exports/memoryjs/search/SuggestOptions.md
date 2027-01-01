[MemoryJS Reference](../../index.md) / [search](index.md) / SuggestOptions

# SuggestOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/SpellChecker.ts:41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SpellChecker.ts#L41)

**Usage**

```ts
interface SuggestOptions
```

Options for `suggest()`.

## Import

```ts
import type { SuggestOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SuggestOptions
```

## Public Members

<a id="member-limit"></a>
- `limit?: number` — Maximum corrections returned. Default 5.
<a id="member-minscore"></a>
- `minScore?: number` — Minimum final score (0..1, higher = better) to include. Default 0.4. Combines normalized Levenshtein similarity with the n-gram Jaccard pre-filter score.
<a id="member-maxdistance"></a>
- `maxDistance?: number` — Maximum Levenshtein edit distance allowed for the final list. Default 3 — accepts typos, rejects unrelated words. Set higher for loose recall.

## See Also

[`SpellChecker`](SpellChecker.md) · [`SpellCheckerConfig`](SpellCheckerConfig.md) · [`SpellSuggestion`](SpellSuggestion.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/SpellChecker.ts#L41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SpellChecker.ts#L41)

<!-- END GENERATED -->
