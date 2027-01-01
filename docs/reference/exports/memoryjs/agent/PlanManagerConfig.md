[MemoryJS Reference](../../index.md) / [agent](index.md) / PlanManagerConfig

# PlanManagerConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/PlanManager.ts:47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/PlanManager.ts#L47)

**Usage**

```ts
interface PlanManagerConfig
```

Configuration for `PlanManager`.

## Import

```ts
import type { PlanManagerConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface PlanManagerConfig
```

## Public Members

<a id="member-validateinvariants"></a>
- `validateInvariants?: boolean` — Run `validatePlanInvariants` after every mutation. Default `true`. Disable in hot-path production scenarios where the O(n) invariant check shows up in profiles.

## See Also

[`CreatePlanOptions`](CreatePlanOptions.md) · [`ListPlansOptions`](ListPlansOptions.md) · [`PlanManager`](PlanManager.md) · [`PushSubGoalOptions`](PushSubGoalOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/PlanManager.ts#L47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/PlanManager.ts#L47)

<!-- END GENERATED -->
