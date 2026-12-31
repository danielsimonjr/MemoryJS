[MemoryJS Reference](../../index.md) / [agent](index.md) / MemoryEngineConfig

# MemoryEngineConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/MemoryEngine.ts:30`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/MemoryEngine.ts#L30)

**Usage**

```ts
interface MemoryEngineConfig
```

Configuration for `MemoryEngine`: dedup thresholds, the dedup scan window, the per-session turn limit and optional semantic dedup.

## Import

```ts
import type { MemoryEngineConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface MemoryEngineConfig
```

## Public Members

<a id="member-jaccardthreshold"></a>
- `jaccardThreshold?: number` — *Unverified: no doc comment*
<a id="member-prefixoverlapthreshold"></a>
- `prefixOverlapThreshold?: number` — *Unverified: no doc comment*
<a id="member-dedupscanwindow"></a>
- `dedupScanWindow?: number` — *Unverified: no doc comment*
<a id="member-maxturnspersession"></a>
- `maxTurnsPerSession?: number` — *Unverified: no doc comment*
<a id="member-semanticdedupenabled"></a>
- `semanticDedupEnabled?: boolean` — *Unverified: no doc comment*
<a id="member-semanticthreshold"></a>
- `semanticThreshold?: number` — *Unverified: no doc comment*
<a id="member-recentturnsforimportance"></a>
- `recentTurnsForImportance?: number` — *Unverified: no doc comment*
<a id="member-exclusionmanager"></a>
- `exclusionManager?: ExclusionManager` — Optional `ExclusionManager` (Phase 3 `do_not_remember`). When supplied, `addTurn` consults `exclusionManager.check(content)` and returns a `blocked` result instead of writing if a rule matches. Omit to disable the write-block path entirely (preserves prior v2.0.x behavior).

## See Also

[`AddTurnOptions`](AddTurnOptions.md) · [`AddTurnResult`](AddTurnResult.md) · [`DedupTier`](DedupTier.md) · [`DuplicateCheckResult`](DuplicateCheckResult.md) · [`MemoryEngine`](MemoryEngine.md) · [`MemoryEngineEventName`](MemoryEngineEventName.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/MemoryEngine.ts#L30`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/MemoryEngine.ts#L30)

<!-- END GENERATED -->
