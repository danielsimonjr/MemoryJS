[MemoryJS Reference](../../index.md) / [agent](index.md) / ImportanceScorerConfig

# ImportanceScorerConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ImportanceScorer.ts:6`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ImportanceScorer.ts#L6)

**Usage**

```ts
interface ImportanceScorerConfig
```

Configuration for `ImportanceScorer`. The three weights combine the length, keyword and overlap signals. The defaults are 0.3, 0.4 and 0.3.

## Import

```ts
import type { ImportanceScorerConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ImportanceScorerConfig
```

## Public Members

<a id="member-domainkeywords"></a>
- `domainKeywords?: Set<string>` — *Unverified: no doc comment*
<a id="member-lengthweight"></a>
- `lengthWeight?: number` — *Unverified: no doc comment*
<a id="member-keywordweight"></a>
- `keywordWeight?: number` — *Unverified: no doc comment*
<a id="member-overlapweight"></a>
- `overlapWeight?: number` — *Unverified: no doc comment*

## See Also

[`ImportanceScorer`](ImportanceScorer.md) · [`ScoreOptions`](ScoreOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ImportanceScorer.ts#L6`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ImportanceScorer.ts#L6)

<!-- END GENERATED -->
