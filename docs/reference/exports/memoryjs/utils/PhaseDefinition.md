[MemoryJS Reference](../../index.md) / [utils](index.md) / PhaseDefinition

# PhaseDefinition

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/operationUtils.ts:99`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/operationUtils.ts#L99)

**Usage**

```ts
interface PhaseDefinition
```

Phase definition for executeWithPhases.

## Import

```ts
import type { PhaseDefinition } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface PhaseDefinition<T>
```

## Public Members

<a id="member-name"></a>
- `name: string` — Phase name (used for progress reporting and cancellation error messages)
<a id="member-weight"></a>
- `weight: number` — Weight of this phase relative to others (higher = more of total progress)
<a id="member-execute"></a>
- `execute: (phaseProgress: (pct: number) => void) => Promise<T>` — Executor function that performs the phase work

## See Also

[`checkCancellation`](checkCancellation.md) · [`createProgress`](createProgress.md) · [`createProgressReporter`](createProgressReporter.md) · [`executeWithPhases`](executeWithPhases.md) · [`processBatchesWithProgress`](processBatchesWithProgress.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/operationUtils.ts#L99`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/operationUtils.ts#L99)

<!-- END GENERATED -->
