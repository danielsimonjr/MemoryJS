[MemoryJS Reference](../../index.md) / [agent](index.md) / ScoreOptions

# ScoreOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ImportanceScorer.ts:16`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ImportanceScorer.ts#L16)

**Usage**

```ts
interface ScoreOptions
```

Optional text that `score` compares with the new content to measure token overlap.

## Import

```ts
import type { ScoreOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ScoreOptions
```

## Public Members

<a id="member-querycontext"></a>
- `queryContext?: string` — *Unverified: no doc comment*
<a id="member-recentturns"></a>
- `recentTurns?: string[]` — *Unverified: no doc comment*

## See Also

[`ImportanceScorer`](ImportanceScorer.md) · [`ImportanceScorerConfig`](ImportanceScorerConfig.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ImportanceScorer.ts#L16`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ImportanceScorer.ts#L16)

<!-- END GENERATED -->
