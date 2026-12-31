[MemoryJS Reference](../../index.md) / [agent](index.md) / CognitiveLoadConfig

# CognitiveLoadConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/CognitiveLoadAnalyzer.ts:20`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/CognitiveLoadAnalyzer.ts#L20)

**Usage**

```ts
interface CognitiveLoadConfig
```

Configuration for CognitiveLoadAnalyzer.

## Import

```ts
import type { CognitiveLoadConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface CognitiveLoadConfig
```

## Public Members

<a id="member-loadthreshold"></a>
- `loadThreshold?: number` — Combined load score at which the context is considered overloaded.
<a id="member-tokenweight"></a>
- `tokenWeight?: number` — Weight given to token-density when computing the final load score.
<a id="member-redundancyweight"></a>
- `redundancyWeight?: number` — Weight given to redundancy ratio when computing the final load score.
<a id="member-diversityweight"></a>
- `diversityWeight?: number` — Weight given to (1 - diversity) when computing the final load score.
<a id="member-maxtokensfordensity"></a>
- `maxTokensForDensity?: number` — Denominator used for token-density normalisation. Typically the maximum token budget for the context window.
<a id="member-redundancythreshold"></a>
- `redundancyThreshold?: number` — Jaccard similarity score at or above which two memories are considered redundant with each other.

## See Also

[`CognitiveLoadAnalyzer`](CognitiveLoadAnalyzer.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/CognitiveLoadAnalyzer.ts#L20`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/CognitiveLoadAnalyzer.ts#L20)

<!-- END GENERATED -->
