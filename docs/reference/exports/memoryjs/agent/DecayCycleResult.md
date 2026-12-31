[MemoryJS Reference](../../index.md) / [agent](index.md) / DecayCycleResult

# DecayCycleResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/DecayScheduler.ts:41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DecayScheduler.ts#L41)

**Usage**

```ts
interface DecayCycleResult
```

Result of a manual decay cycle run.

## Import

```ts
import type { DecayCycleResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface DecayCycleResult
```

## Public Members

<a id="member-decay"></a>
- `decay: DecayResult` — Decay analysis results
<a id="member-forget"></a>
- `forget?: ForgetResult` — Forget operation results (if autoForget enabled)

## See Also

[`DecayScheduler`](DecayScheduler.md) · [`DecaySchedulerConfig`](DecaySchedulerConfig.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DecayScheduler.ts#L41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DecayScheduler.ts#L41)

<!-- END GENERATED -->
