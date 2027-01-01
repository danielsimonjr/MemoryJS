[MemoryJS Reference](../../index.md) / [core](index.md) / TransitionFilter

# TransitionFilter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/core/TransitionLedger.ts:54`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/TransitionLedger.ts#L54)

**Usage**

```ts
interface TransitionFilter
```

Filter criteria for querying transition events.

## Import

```ts
import type { TransitionFilter } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface TransitionFilter
```

## Public Members

<a id="member-entityid"></a>
- `entityId?: string` — Filter by entity name
<a id="member-agentid"></a>
- `agentId?: string` — Filter by agent ID
<a id="member-field"></a>
- `field?: string` — Filter by field name
<a id="member-fromtime"></a>
- `fromTime?: string` — Filter events after this ISO 8601 timestamp
<a id="member-totime"></a>
- `toTime?: string` — Filter events before this ISO 8601 timestamp
<a id="member-limit"></a>
- `limit?: number` — Maximum number of results

## See Also

[`TransitionEvent`](TransitionEvent.md) · [`TransitionLedger`](TransitionLedger.md) · [`BatchTransaction`](BatchTransaction.md) · [`canTransition`](canTransition.md) · [`createStorage`](createStorage.md) · [`createStorageFromPath`](createStorageFromPath.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/TransitionLedger.ts#L54`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/TransitionLedger.ts#L54)

<!-- END GENERATED -->
