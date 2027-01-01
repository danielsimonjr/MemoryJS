[MemoryJS Reference](../../index.md) / [agent](index.md) / WorkingMemoryConfig

# WorkingMemoryConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/WorkingMemoryManager.ts:28`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/WorkingMemoryManager.ts#L28)

**Usage**

```ts
interface WorkingMemoryConfig
```

Configuration for WorkingMemoryManager.

## Import

```ts
import type { WorkingMemoryConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface WorkingMemoryConfig
```

## Public Members

<a id="member-defaultttlhours"></a>
- `defaultTTLHours?: number` — Default TTL in hours (default: 24)
<a id="member-maxpersession"></a>
- `maxPerSession?: number` — Maximum memories per session (default: 100)
<a id="member-autopromote"></a>
- `autoPromote?: boolean` — Auto-promote memories meeting threshold (default: false)
<a id="member-autopromoteconfidencethreshold"></a>
- `autoPromoteConfidenceThreshold?: number` — Confidence threshold for auto-promotion (default: 0.8)
<a id="member-autopromoteconfirmationthreshold"></a>
- `autoPromoteConfirmationThreshold?: number` — Confirmation threshold for auto-promotion (default: 2)
<a id="member-entropyfilter"></a>
- `entropyFilter?: EntropyFilterConfig` — Optional entropy filter configuration. When provided, content that does not meet the minimum Shannon entropy threshold will be rejected with a LowEntropyContentError instead of being stored. Set to null/undefined to disable (default: disabled).
<a id="member-exclusionmanager"></a>
- `exclusionManager?: ExclusionManager` — Optional `ExclusionManager` (Phase 3 `do_not_remember`). When supplied, `createWorkingMemory` calls `exclusionManager.check(content)` before any other gate (importance, TTL, entropy) and throws `MemoryWriteBlockedError` if the content matches an active rule. Omit to disable the write-block path entirely.

## See Also

[`ConfirmationResult`](ConfirmationResult.md) · [`PromotionCriteria`](PromotionCriteria.md) · [`PromotionMarkOptions`](PromotionMarkOptions.md) · [`PromotionResult`](PromotionResult.md) · [`SessionMemoryFilter`](SessionMemoryFilter.md) · [`WorkingMemoryManager`](WorkingMemoryManager.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/WorkingMemoryManager.ts#L28`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/WorkingMemoryManager.ts#L28)

<!-- END GENERATED -->
