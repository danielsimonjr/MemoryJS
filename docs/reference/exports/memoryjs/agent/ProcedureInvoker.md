[MemoryJS Reference](../../index.md) / [agent](index.md) / ProcedureInvoker

# ProcedureInvoker

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/ProspectiveMemoryManager.ts:62`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ProspectiveMemoryManager.ts#L62)

**Usage**

```ts
type ProcedureInvoker
```

Callback fired when a prospective intention with `action.kind === 'invoke'` activates. Dependency-injected per D1 so the manager doesn't import `ProcedureManager` directly.

## Import

```ts
import type { ProcedureInvoker } from '@danielsimonjr/memoryjs';
```

## Details

- **Contract**: the manager will await this and surface any rejection on `FiredEvent.invocationError` — it will NOT unwind the fire. The intention transitions to `'fired'` either way; the caller observes downstream failure through the returned event.

### TypeScript signatures

```ts
type ProcedureInvoker = (
  procedureId: string,
  context: FiredEvent
) => Promise<void>;
```

## See Also

[`PredicateEvaluator`](PredicateEvaluator.md) · [`ProspectiveMemoryConfig`](ProspectiveMemoryConfig.md) · [`ProspectiveMemoryManager`](ProspectiveMemoryManager.md) · [`ScheduleOptions`](ScheduleOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ProspectiveMemoryManager.ts#L62`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ProspectiveMemoryManager.ts#L62)

<!-- END GENERATED -->
