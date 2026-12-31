[MemoryJS Reference](../../index.md) / [features](index.md) / GovernanceActor

# GovernanceActor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/GovernanceManager.ts:59`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/GovernanceManager.ts#L59)

**Usage**

```ts
interface GovernanceActor
```

The identity on whose behalf a governed write runs.

## Import

```ts
import type { GovernanceActor } from '@danielsimonjr/memoryjs';
```

## Details

- `caller`: a write for a caller-supplied identity, for example the `agentId` of a working memory. - `system`: a maintenance write that no caller asked for (decay, consolidation, dream cycles, index upkeep).   Its `id` is `system:<Component>`, for example `system:DecayEngine`. See {@link SYSTEM_WRITER_PREFIX}.

## TypeScript Signatures

```ts
interface GovernanceActor
```

## Public Members

<a id="member-kind"></a>
- `kind: "system" | "caller"` — `caller` for a write on behalf of a caller identity, `system` for a maintenance write.
<a id="member-id"></a>
- `id: string` — The caller identity, or `system:<Component>` for a system write.

## See Also

[`GovernanceError`](GovernanceError.md) · [`GovernanceManager`](GovernanceManager.md) · [`GovernanceManagerOptions`](GovernanceManagerOptions.md) · [`GovernanceOperationOptions`](GovernanceOperationOptions.md) · [`GovernancePolicy`](GovernancePolicy.md) · [`GovernanceTransaction`](GovernanceTransaction.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/GovernanceManager.ts#L59`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/GovernanceManager.ts#L59)

<!-- END GENERATED -->
