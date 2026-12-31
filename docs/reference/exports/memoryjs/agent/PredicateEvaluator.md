[MemoryJS Reference](../../index.md) / [agent](index.md) / PredicateEvaluator

# PredicateEvaluator

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/ProspectiveMemoryManager.ts:75`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ProspectiveMemoryManager.ts#L75)

**Usage**

```ts
type PredicateEvaluator
```

Evaluates the predicate of a `conditional` trigger during `tick()`.

## Import

```ts
import type { PredicateEvaluator } from '@danielsimonjr/memoryjs';
```

## Details

- Return `true` to fire the intention. Only the boolean `true` fires; any other value does not. A throw or rejection is treated as `false` and is logged once per intention. Code-only: there is no environment variable and no built-in predicate language.

### TypeScript signatures

```ts
type PredicateEvaluator = (
  predicate: string,
  context: ProspectiveEvaluationContext
) => boolean | Promise<boolean>;
```

## See Also

[`ProcedureInvoker`](ProcedureInvoker.md) · [`ProspectiveMemoryConfig`](ProspectiveMemoryConfig.md) · [`ProspectiveMemoryManager`](ProspectiveMemoryManager.md) · [`ScheduleOptions`](ScheduleOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ProspectiveMemoryManager.ts#L75`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ProspectiveMemoryManager.ts#L75)

<!-- END GENERATED -->
