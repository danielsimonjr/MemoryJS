[MemoryJS Reference](../../index.md) / [agent](index.md) / ProcedureManagerConfig

# ProcedureManagerConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/procedural/ProcedureManager.ts:34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/ProcedureManager.ts#L34)

**Usage**

```ts
interface ProcedureManagerConfig
```

Options for ProcedureManager.

## Import

```ts
import type { ProcedureManagerConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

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
- Source [`src/agent/procedural/ProcedureManager.ts#L34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/ProcedureManager.ts#L34)

<!-- END GENERATED -->
