[MemoryJS Reference](../../index.md) / [search](index.md) / SpellChecker

# SpellChecker

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/SpellChecker.ts:74`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SpellChecker.ts#L74)

**Usage**

```ts
new SpellChecker(storage, config?)
```

Suggests vocabulary terms that are close to a possibly misspelled query.

## Import

```ts
import { SpellChecker } from '@danielsimonjr/memoryjs';
```

## Details

- An n-gram pre-filter selects candidates. Levenshtein distance ranks them. The vocabulary builds on the first `suggest()` call and on `rebuild()`.

### TypeScript signatures

```ts
class SpellChecker
new SpellChecker(storage: IGraphStorage, config?: SpellCheckerConfig): SpellChecker
```

## Public Members

<a id="member-suggest"></a>
- `suggest(query: string, options?: SuggestOptions): Promise<SpellSuggestion[]>` — Suggest close matches for `query`. Returns an empty array when the vocabulary is empty or no candidate clears the score / distance gates.
<a id="member-rebuild"></a>
- `rebuild(): Promise<void>` — Force a rebuild of the vocabulary + n-gram index. Call after bulk entity changes; the lazy cache is otherwise correct for low-churn graphs.
<a id="member-vocabularysize"></a>
- `vocabularySize(): number` — Size of the indexed vocabulary. Mostly for diagnostics.

## See Also

[`SpellCheckerConfig`](SpellCheckerConfig.md) · [`SpellSuggestion`](SpellSuggestion.md) · [`SuggestOptions`](SuggestOptions.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/SpellChecker.ts#L74`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SpellChecker.ts#L74)

<!-- END GENERATED -->
