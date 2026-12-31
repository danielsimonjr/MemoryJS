[MemoryJS Reference](../../index.md) / [agent](index.md) / DecaySchedulerConfig

# DecaySchedulerConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/DecayScheduler.ts:23`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/DecayScheduler.ts#L23)

**Usage**

```ts
interface DecaySchedulerConfig
```

Configuration for scheduled decay.

## Import

```ts
import type { DecaySchedulerConfig } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface DecaySchedulerConfig
```

## Public Members

<a id="member-decayintervalms"></a>
- `decayIntervalMs?: number` — Interval between decay runs in milliseconds (default: 1 hour)
<a id="member-autoforget"></a>
- `autoForget?: boolean` — Enable automatic forgetting after decay analysis
<a id="member-forgetoptions"></a>
- `forgetOptions?: ForgetOptions` — Options for forget operations when autoForget is enabled
<a id="member-ondecaycomplete"></a>
- `onDecayComplete?: (result: DecayResult) => void` — Callback when decay analysis completes
<a id="member-onforgetcomplete"></a>
- `onForgetComplete?: (result: ForgetResult) => void` — Callback when forget operation completes
<a id="member-onerror"></a>
- `onError?: (error: Error) => void` — Callback when an error occurs during a cycle

## See Also

[`DecayCycleResult`](DecayCycleResult.md) · [`DecayScheduler`](DecayScheduler.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DecayScheduler.ts#L23`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/DecayScheduler.ts#L23)

<!-- END GENERATED -->
