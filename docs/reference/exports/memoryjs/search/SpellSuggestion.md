[MemoryJS Reference](../../index.md) / [search](index.md) / SpellSuggestion

# SpellSuggestion

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/SpellChecker.ts:59`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SpellChecker.ts#L59)

**Usage**

```ts
interface SpellSuggestion
```

A single ranked correction.

## Import

```ts
import type { SpellSuggestion } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SpellSuggestion
```

## Public Members

<a id="member-correction"></a>
- `correction: string` — The corrected term from the vocabulary.
<a id="member-score"></a>
- `score: number` — Final ranking score in [0, 1].
<a id="member-distance"></a>
- `distance: number` — Levenshtein distance from the query to the correction.

## See Also

[`SpellChecker`](SpellChecker.md) · [`SpellCheckerConfig`](SpellCheckerConfig.md) · [`SuggestOptions`](SuggestOptions.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/SpellChecker.ts#L59`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SpellChecker.ts#L59)

<!-- END GENERATED -->
