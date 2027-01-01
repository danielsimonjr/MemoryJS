[MemoryJS Reference](../../index.md) / [agent](index.md) / PromotionMarkOptions

# PromotionMarkOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/WorkingMemoryManager.ts:75`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/WorkingMemoryManager.ts#L75)

**Usage**

```ts
interface PromotionMarkOptions
```

Options for marking memory for promotion.

## Import

```ts
import type { PromotionMarkOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface PromotionMarkOptions
```

## Public Members

<a id="member-targettype"></a>
- `targetType?: "episodic" | "semantic"` — Target memory type after promotion
<a id="member-priority"></a>
- `priority?: number` — Priority for promotion (higher = promoted sooner)
<a id="member-reason"></a>
- `reason?: string` — Reason for marking

## See Also

[`ConfirmationResult`](ConfirmationResult.md) · [`PromotionCriteria`](PromotionCriteria.md) · [`PromotionResult`](PromotionResult.md) · [`SessionMemoryFilter`](SessionMemoryFilter.md) · [`WorkingMemoryConfig`](WorkingMemoryConfig.md) · [`WorkingMemoryManager`](WorkingMemoryManager.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/WorkingMemoryManager.ts#L75`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/WorkingMemoryManager.ts#L75)

<!-- END GENERATED -->
