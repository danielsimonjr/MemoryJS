[MemoryJS Reference](../../index.md) / [agent](index.md) / SessionMemoryFilter

# SessionMemoryFilter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/WorkingMemoryManager.ts:59`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/WorkingMemoryManager.ts#L59)

**Usage**

```ts
interface SessionMemoryFilter
```

Filter options for session memory queries.

## Import

```ts
import type { SessionMemoryFilter } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SessionMemoryFilter
```

## Public Members

<a id="member-entitytype"></a>
- `entityType?: string` — Filter by entity type
<a id="member-taskid"></a>
- `taskId?: string` — Filter by task ID
<a id="member-minimportance"></a>
- `minImportance?: number` — Minimum importance
<a id="member-maximportance"></a>
- `maxImportance?: number` — Maximum importance
<a id="member-excludeexpired"></a>
- `excludeExpired?: boolean` — Include only non-expired

## See Also

[`ConfirmationResult`](ConfirmationResult.md) · [`PromotionCriteria`](PromotionCriteria.md) · [`PromotionMarkOptions`](PromotionMarkOptions.md) · [`PromotionResult`](PromotionResult.md) · [`WorkingMemoryConfig`](WorkingMemoryConfig.md) · [`WorkingMemoryManager`](WorkingMemoryManager.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/WorkingMemoryManager.ts#L59`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/WorkingMemoryManager.ts#L59)

<!-- END GENERATED -->
