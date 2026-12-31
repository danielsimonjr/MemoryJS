[MemoryJS Reference](../../index.md) / [agent](index.md) / DecayEngine

# DecayEngine

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/DecayEngine.ts:186`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/DecayEngine.ts#L186)

**Usage**

```ts
new DecayEngine(storage, accessTracker, config)
```

Implements time-based memory importance decay.

## Import

```ts
import { DecayEngine } from '@danielsimonjr/memoryjs';
```

## Details

- The DecayEngine uses exponential decay to model how memories weaken over time unless reinforced. This mimics natural cognitive processes where unused information gradually becomes less accessible.
- Key features: - Exponential decay formula with configurable half-life - Importance modulation: important memories decay slower - Access modulation: frequently accessed memories decay slower - Strength multiplier from confirmations and access count - Minimum importance floor prevents complete forgetting

## TypeScript Signatures

```ts
class DecayEngine
new DecayEngine(storage: IGraphStorage, accessTracker: AccessTracker, config?: DecayEngineConfig): DecayEngine
```

## Public Members

<a id="member-static-calculatedecayfactorstatic"></a>
- `static calculateDecayFactorStatic(lastAccessedAt: string, halfLifeHours?: number): number` — Static utility to calculate decay factor without instance.
<a id="member-calculatedecayfactor"></a>
- `calculateDecayFactor(lastAccessedAt: string, halfLifeHours: number, importanceBoost?: number, entity?: { ttl?: number; createdAt?: string; }): number` — Calculate decay factor based on time since last access.  Uses exponential decay: e^(-ln(2) * age_hours / half_life_hours) - Returns 1.0 for just-accessed memories - Returns 0.5 after one half-life - Approaches 0 for very old memories  TTL awareness: when `entity` is provided and the entity has a TTL that has been exceeded, the effective half-life is divided by `ttlExpiredDecayMultiplier` so that past-TTL entities decay significantly faster.
<a id="member-calculateeffectiveimportance"></a>
- `calculateEffectiveImportance(entity: AgentEntity): number` — Calculate effective importance considering decay, TTL, confidence, and strength.  Formula: base_importance * decay_factor * strength_multiplier * confidence_factor  - base_importance: Entity's stated importance (0-10) - decay_factor: Time-based decay (0-1), accelerated for past-TTL entities;   when `connectivityProtection` > 0 and a degree snapshot is available,   lifted toward 1 for well-connected entities (see DecayEngineConfig) - strength_multiplier: Boost from confirmations and accesses - confidence_factor: Decayed confidence based on entity age  Result is clamped to minimum importance floor.
<a id="member-calculateconfidencefactor"></a>
- `calculateConfidenceFactor(entity: AgentEntity): number` — Calculate confidence decay factor based on entity age.  If the entity has an explicit confidence value, it is decayed over time at the configured rate. If no confidence is set, returns 1.0 (no penalty).  Formula: max(0.1, confidence * e^(-confidenceDecayRate * ageHours))
<a id="member-getfreshnessmanager"></a>
- `getFreshnessManager(): FreshnessManager` — Get the FreshnessManager used internally. Exposed for callers that need freshness calculations alongside decay.
<a id="member-refreshconnectivitysnapshot"></a>
- `refreshConnectivitySnapshot(): Promise<void>` — Refresh the degree snapshot used for connectivity protection.  `calculateEffectiveImportance` is synchronous, so it reads entity degrees from this cached snapshot. The batch operations (`applyDecay`, `getDecayedMemories`, `getMemoriesAtRisk`, `forgetWeakMemories`) refresh it automatically from the graph they already load; call this method directly before ad-hoc single-entity scoring when relations may have changed. No-op cost when `connectivityProtection` is 0 apart from the graph load.
<a id="member-calculateprdeffectiveimportance"></a>
- `calculatePrdEffectiveImportance(entity: AgentEntity, queryContext?: string, now?: number): number` — Calculate effective importance using the Context Engine PRD formula.  Distinct from `calculateEffectiveImportance` (legacy formula preserved for `DecayScheduler`, `SearchManager`, `SemanticForget`, etc.).  Formula: ``` effective = importance × recency × freshness + relevance_boost   recency         = e^(−decayRate × age_seconds)   freshness       = e^(−freshnessCoefficient × seconds_since_last_access)   relevance_boost = (|query_tokens ∩ turn_tokens| / |query_tokens|) × relevanceWeight ```  `importance` is auto-scaled from memoryjs's `[0, 10]` range to PRD's `[1.0, 3.0]` range via `prd_importance = 1.0 + (memoryjs_importance / 10.0) * 2.0`.
<a id="member-prdminimportancethreshold"></a>
- `prdMinImportanceThreshold: number` — Read-only accessor for the configured PRD `min_importance_threshold`.
<a id="member-getdecayedmemories"></a>
- `getDecayedMemories(threshold: number): Promise<AgentEntity[]>` — Get memories that have decayed below threshold.  Queries all AgentEntity records and returns those with effective importance below the specified threshold.
<a id="member-getmemoriesatrisk"></a>
- `getMemoriesAtRisk(threshold?: number): Promise<AgentEntity[]>` — Get memories at risk of being forgotten.  Returns memories with effective importance between minImportance and threshold. These are memories that have decayed significantly but haven't yet reached the forgetting threshold.
<a id="member-reinforcememory"></a>
- `reinforceMemory(entityName: string, options?: ReinforcementOptions): Promise<void>` — Reinforce a memory to strengthen it against decay.  Strengthening includes: - Resetting decay timer (updating lastAccessedAt) - Incrementing confirmationCount - Optionally boosting confidence - Recording access via AccessTracker
<a id="member-reinforcememories"></a>
- `reinforceMemories(entityNames: readonly string[], options?: BatchReinforcementOptions): Promise<void>` — Reinforce many memories at once.  Equivalent to calling `reinforceMemory` for each name, but with delta-capable storage the reinforcement fields are written in one `updateEntities` call and access tracking is batched too.  All names must exist: a missing name throws before any write.
<a id="member-forgetweakmemories"></a>
- `forgetWeakMemories(options: ForgetOptions): Promise<ForgetResult>` — Forget (delete or archive) memories below threshold.  Selects memories based on: - Effective importance below threshold - Age filter (olderThanHours) - Tag exclusions (excludeTags)  In non-dry-run mode, removes both entities and their relations.
<a id="member-applydecay"></a>
- `applyDecay(options?: DecayOperationOptions): Promise<DecayResult>` — Apply decay calculations to all memories (batch operation).  Can optionally persist updated effective importance values or run in dry-run mode for analysis only.
<a id="member-getconfig"></a>
- `getConfig(): Readonly<Required<DecayEngineConfig>>` — Get current configuration.

## Examples

**In[1]:=**
```ts
const decay = new DecayEngine(storage, accessTracker);
const effective = decay.calculateEffectiveImportance(entity);
const decayed = await decay.getDecayedMemories(0.1);
await decay.reinforceMemory('entity_name');
```
*Not executed during generation.*

## See Also

[`DecayEngineConfig`](DecayEngineConfig.md) · [`DecayOperationOptions`](DecayOperationOptions.md) · [`ReinforcementOptions`](ReinforcementOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DecayEngine.ts#L186`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/DecayEngine.ts#L186)

<!-- END GENERATED -->
