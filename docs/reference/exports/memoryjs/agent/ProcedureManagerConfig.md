[MemoryJS Reference](../../index.md) / [agent](index.md) / ProcedureManagerConfig

# ProcedureManagerConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/procedural/ProcedureManager.ts:34`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/ProcedureManager.ts#L34)

**Usage**

```ts
interface ProcedureManagerConfig
```

Options for {@link ProcedureManager}.

## Import

```ts
import type { ProcedureManagerConfig } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ProcedureManagerConfig
```

## Public Members

<a id="member-successratealpha"></a>
- `successRateAlpha?: number` — EWMA weight for new feedback in `refineProcedure` (default 0.2).

## See Also

[`ProcedureManager`](ProcedureManager.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/ProcedureManager.ts#L34`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/ProcedureManager.ts#L34)

<!-- END GENERATED -->
