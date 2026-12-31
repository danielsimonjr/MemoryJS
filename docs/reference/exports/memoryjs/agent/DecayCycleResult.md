[MemoryJS Reference](../../index.md) / [agent](index.md) / DecayCycleResult

# DecayCycleResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/DecayScheduler.ts:41`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/DecayScheduler.ts#L41)

**Usage**

```ts
interface DecayCycleResult
```

Result of a manual decay cycle run.

## Import

```ts
import type { DecayCycleResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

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
- Source [`src/agent/DecayScheduler.ts#L41`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/DecayScheduler.ts#L41)

<!-- END GENERATED -->
