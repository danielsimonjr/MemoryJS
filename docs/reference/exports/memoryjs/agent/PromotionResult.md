[MemoryJS Reference](../../index.md) / [agent](index.md) / PromotionResult

# PromotionResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/WorkingMemoryManager.ts:101`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/WorkingMemoryManager.ts#L101)

**Usage**

```ts
interface PromotionResult
```

Result of a promotion operation.

## Import

```ts
import type { PromotionResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface PromotionResult
```

## Public Members

<a id="member-entityname"></a>
- `entityName: string` — Name of promoted entity
<a id="member-fromtype"></a>
- `fromType: "working"` — Previous memory type
<a id="member-totype"></a>
- `toType: "episodic" | "semantic"` — New memory type
<a id="member-promotedat"></a>
- `promotedAt: string` — Timestamp of promotion

## See Also

[`ConfirmationResult`](ConfirmationResult.md) · [`PromotionCriteria`](PromotionCriteria.md) · [`PromotionMarkOptions`](PromotionMarkOptions.md) · [`SessionMemoryFilter`](SessionMemoryFilter.md) · [`WorkingMemoryConfig`](WorkingMemoryConfig.md) · [`WorkingMemoryManager`](WorkingMemoryManager.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/WorkingMemoryManager.ts#L101`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/WorkingMemoryManager.ts#L101)

<!-- END GENERATED -->
