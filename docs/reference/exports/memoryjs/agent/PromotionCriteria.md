[MemoryJS Reference](../../index.md) / [agent](index.md) / PromotionCriteria

# PromotionCriteria

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/WorkingMemoryManager.ts:87`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/WorkingMemoryManager.ts#L87)

**Usage**

```ts
interface PromotionCriteria
```

Criteria for identifying promotion candidates.

## Import

```ts
import type { PromotionCriteria } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface PromotionCriteria
```

## Public Members

<a id="member-includemarked"></a>
- `includeMarked?: boolean` — Include explicitly marked memories (default: true)
<a id="member-minconfidence"></a>
- `minConfidence?: number` — Minimum confidence for auto-promotion
<a id="member-minconfirmations"></a>
- `minConfirmations?: number` — Minimum confirmations for auto-promotion
<a id="member-minaccesscount"></a>
- `minAccessCount?: number` — Minimum access count

## See Also

[`ConfirmationResult`](ConfirmationResult.md) · [`PromotionMarkOptions`](PromotionMarkOptions.md) · [`PromotionResult`](PromotionResult.md) · [`SessionMemoryFilter`](SessionMemoryFilter.md) · [`WorkingMemoryConfig`](WorkingMemoryConfig.md) · [`WorkingMemoryManager`](WorkingMemoryManager.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/WorkingMemoryManager.ts#L87`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/WorkingMemoryManager.ts#L87)

<!-- END GENERATED -->
