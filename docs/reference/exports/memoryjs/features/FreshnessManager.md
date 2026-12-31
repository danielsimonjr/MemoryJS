[MemoryJS Reference](../../index.md) / [features](index.md) / FreshnessManager

# FreshnessManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/features/FreshnessManager.ts:74`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/FreshnessManager.ts#L74)

**Usage**

```ts
new FreshnessManager(_storage, config)
```

Manages temporal governance and freshness auditing for knowledge-graph entities.

## Import

```ts
import { FreshnessManager } from '@danielsimonjr/memoryjs';
```

## Details

- Freshness formula (when TTL is set):   timeRatio   = max(0, 1 - ageMs / ttl)          // linear 1→0 over TTL lifetime   ttlScore    = timeRatio   confScore   = confidence ?? 1.0   freshness   = ttlScore * ttlWeight + confScore * (1 - ttlWeight)
- When no TTL is set, an exponential half-life decay is used instead of ttlScore:   decayScore  = e^(-ln2 * ageHours / halfLifeHours)   freshness   = decayScore * ttlWeight + confScore * (1 - ttlWeight)

## TypeScript Signatures

```ts
class FreshnessManager
new FreshnessManager(_storage?: IGraphStorage | null, config?: FreshnessManagerConfig): FreshnessManager
```

## Public Members

<a id="member-calculatefreshness"></a>
- `calculateFreshness(entity: Entity): number` — Calculate the freshness score for a single entity.  Returns a value between 0 (completely stale) and 1 (perfectly fresh). A newly created entity with no confidence override scores ~1.0.
<a id="member-computeexpiresat"></a>
- `computeExpiresAt(entity: Entity): string | undefined` — Compute the expiry timestamp for an entity.
<a id="member-annotateentity"></a>
- `annotateEntity(entity: Entity): Entity` — Annotate an entity with computed freshness fields (freshnessScore, expiresAt). Does not mutate the original; returns a new object.
<a id="member-getstaleentities"></a>
- `getStaleEntities(storage: IGraphStorage, threshold?: number): Promise<Entity[]>` — Return all entities whose freshness score is below the given threshold.
<a id="member-getexpiredentities"></a>
- `getExpiredEntities(storage: IGraphStorage): Promise<Entity[]>` — Return all entities that have passed their TTL expiry.  Entities without a TTL are never considered expired via this method.
<a id="member-refreshentity"></a>
- `refreshEntity(entityName: string, storage: IGraphStorage): Promise<Entity>` — Reset freshness for an entity by updating its creation timestamp to now.  This effectively makes the entity "brand new" for freshness purposes. Also resets confidence to 1.0 if it was below 1.0.
<a id="member-generatereport"></a>
- `generateReport(storage: IGraphStorage, threshold?: number): Promise<FreshnessReport>` — Generate a freshness report across all entities.
<a id="member-isexpired"></a>
- `isExpired(entity: Entity): boolean` — Check whether an entity has passed its TTL expiry.
<a id="member-getconfig"></a>
- `getConfig(): Readonly<Required<FreshnessManagerConfig>>` — Get current configuration (read-only).

## Examples

**In[1]:=**
```ts
const fm = new FreshnessManager(storage);
const score = fm.calculateFreshness(entity);
const stale = await fm.getStaleEntities(storage);
const report = await fm.generateReport(storage);
```
*Not executed during generation.*

## See Also

[`FreshnessManagerConfig`](FreshnessManagerConfig.md) · [`FreshnessReport`](FreshnessReport.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/FreshnessManager.ts#L74`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/FreshnessManager.ts#L74)

<!-- END GENERATED -->
