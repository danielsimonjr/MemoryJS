[MemoryJS Reference](../../index.md) / [core](index.md) / TransitionEvent

# TransitionEvent

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/core/TransitionLedger.ts:30`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/TransitionLedger.ts#L30)

**Usage**

```ts
interface TransitionEvent
```

Represents a single state transition event in the ledger.

## Import

```ts
import type { TransitionEvent } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface TransitionEvent
```

## Public Members

<a id="member-id"></a>
- `id: string` — Unique event ID (e.g., txn_{timestamp}_{random})
<a id="member-entityid"></a>
- `entityId: string` — Entity name affected
<a id="member-agentid"></a>
- `agentId?: string` — Which agent made the change
<a id="member-field"></a>
- `field: string` — What changed (e.g., 'importance', 'observations', 'status')
<a id="member-from"></a>
- `from: unknown` — Previous value
<a id="member-to"></a>
- `to: unknown` — New value
<a id="member-reason"></a>
- `reason?: string` — Why the change was made
<a id="member-timestamp"></a>
- `timestamp: string` — ISO 8601 timestamp
<a id="member-tokencost"></a>
- `tokenCost?: number` — Optional cost tracking

## See Also

[`TransitionFilter`](TransitionFilter.md) · [`TransitionLedger`](TransitionLedger.md) · [`BatchTransaction`](BatchTransaction.md) · [`canTransition`](canTransition.md) · [`createStorage`](createStorage.md) · [`createStorageFromPath`](createStorageFromPath.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/TransitionLedger.ts#L30`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/TransitionLedger.ts#L30)

<!-- END GENERATED -->
