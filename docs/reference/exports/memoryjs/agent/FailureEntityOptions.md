[MemoryJS Reference](../../index.md) / [agent](index.md) / FailureEntityOptions

# FailureEntityOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/FailureManager.ts:69`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/FailureManager.ts#L69)

**Usage**

```ts
interface FailureEntityOptions
```

Optional per-record metadata (entity-level fields not on FailureRecord itself).

## Import

```ts
import type { FailureEntityOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface FailureEntityOptions
```

## Public Members

<a id="member-tags"></a>
- `tags?: string[]` — Tags applied to the persisted entity (inherited `AgentEntity.tags`).
<a id="member-importance"></a>
- `importance?: number` — Importance 0-10. Default 7 (failures are high-importance by default).
<a id="member-agentid"></a>
- `agentId?: string` — Agent that recorded this failure.
<a id="member-pgsnapshot"></a>
- `pgSnapshot?: PGSnapshot` — Required when `blamedComponent.kind` is `pg-node`. `record` checks `snapshot.nodes` and does not store the snapshot.

## See Also

[`FailureGetAllOptions`](FailureGetAllOptions.md) · [`FailureInput`](FailureInput.md) · [`FailureLookupOptions`](FailureLookupOptions.md) · [`FailureManager`](FailureManager.md) · [`FailureManagerConfig`](FailureManagerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/FailureManager.ts#L69`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/FailureManager.ts#L69)

<!-- END GENERATED -->
