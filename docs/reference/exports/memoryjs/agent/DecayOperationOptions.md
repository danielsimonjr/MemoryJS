[MemoryJS Reference](../../index.md) / [agent](index.md) / DecayOperationOptions

# DecayOperationOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/DecayEngine.ts:110`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DecayEngine.ts#L110)

**Usage**

```ts
interface DecayOperationOptions
```

Options for batch decay operations. Extends DecayEngineConfig with operation-specific options. Note: applyDecay is always read-only (never persists changes).

## Import

```ts
import type { DecayOperationOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface DecayOperationOptions
```

## Public Members

<a id="member-halflifehours"></a>
- `halfLifeHours?: number` — Base half-life in hours (default: 168 = 1 week)
<a id="member-importancemodulation"></a>
- `importanceModulation?: boolean` — Enable importance-based half-life modulation (default: true)
<a id="member-accessmodulation"></a>
- `accessModulation?: boolean` — Enable access frequency-based modulation (default: true)
<a id="member-minimportance"></a>
- `minImportance?: number` — Minimum importance floor (default: 0.1)
<a id="member-ttlexpireddecaymultiplier"></a>
- `ttlExpiredDecayMultiplier?: number` — TTL acceleration multiplier for past-TTL entities (default: 3.0). Entities that have exceeded their TTL decay at this multiple of the normal decay rate, reflecting that they are overdue for renewal.
<a id="member-confidencedecayrate"></a>
- `confidenceDecayRate?: number` — Rate at which confidence decays per hour as a fraction (default: 0.001). Applied on top of time-based decay so that uncertainty accumulates over time.
<a id="member-applyconfidencetoimportance"></a>
- `applyConfidenceToImportance?: boolean` — Whether to fold the confidence factor into effective importance (default: false). When false, confidence is tracked separately via calculateConfidenceFactor() but does not affect calculateEffectiveImportance(). Enable to make low-confidence memories decay faster in importance.
<a id="member-connectivityprotection"></a>
- `connectivityProtection?: number` — Connectivity protection strength in [0, 1] (default: 0 = off). Well-connected entities decay slower: `effectiveDecayFactor = decayFactor + (1 - decayFactor) × connectivityProtection × normalizedDegree` where `normalizedDegree` is the entity's relation degree divided by the maximum degree in the graph. At protection 1 a max-degree entity does not decay at all; at 0 behavior is unchanged. Values outside [0, 1] are clamped. Applies only to the legacy `calculateEffectiveImportance` path, never to `calculatePrdEffectiveImportance`. Because `calculateEffectiveImportance` is synchronous, degrees are read from a cached snapshot that is refreshed by the batch operations (`applyDecay`, `getDecayedMemories`, `getMemoriesAtRisk`, `forgetWeakMemories`) or explicitly via `refreshConnectivitySnapshot()`. Before the first refresh no protection is applied.
<a id="member-decayrate"></a>
- `decayRate?: number` — PRD `decay_rate`: exponential decay rate per second for the recency term in `calculatePrdEffectiveImportance`. When absent, derived from `halfLifeHours` via `ln(2) / (halfLifeHours * 3600)`. Distinct from the legacy half-life formula used by `calculateEffectiveImportance`.
<a id="member-freshnesscoefficient"></a>
- `freshnessCoefficient?: number` — PRD `freshness_coefficient`: exponential coefficient for the freshness term (per second since last access). Default 0.01.
<a id="member-relevanceweight"></a>
- `relevanceWeight?: number` — PRD `relevance_weight`: scaling factor for the relevance-boost term. Default 0.35.
<a id="member-minimportancethreshold"></a>
- `minImportanceThreshold?: number` — PRD `min_importance_threshold`: retrieval-time filter for `IMemoryBackend.get_weighted` and similar callers. Distinct from `minImportance` (which is a clamp applied during scoring) — this is a *filter* applied to the final score. Entities scoring below it are pruned. Default 0.1.

## See Also

[`DecayEngine`](DecayEngine.md) · [`DecayEngineConfig`](DecayEngineConfig.md) · [`ReinforcementOptions`](ReinforcementOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DecayEngine.ts#L110`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DecayEngine.ts#L110)

<!-- END GENERATED -->
