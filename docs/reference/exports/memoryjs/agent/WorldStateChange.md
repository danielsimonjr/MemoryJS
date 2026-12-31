[MemoryJS Reference](../../index.md) / [agent](index.md) / WorldStateChange

# WorldStateChange

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/world/WorldStateSnapshot.ts:28`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/world/WorldStateSnapshot.ts#L28)

**Usage**

```ts
interface WorldStateChange
```

Diff between two snapshots.

## Import

```ts
import type { WorldStateChange } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface WorldStateChange
```

## Public Members

<a id="member-removed"></a>
- `removed: WorldStateEntity[]` — Entities present only in the *before* snapshot.
<a id="member-added"></a>
- `added: WorldStateEntity[]` — Entities present only in the *after* snapshot.
<a id="member-modified"></a>
- `modified: { name: string; before: WorldStateEntity; after: WorldStateEntity; fields: ReadonlyArray<keyof WorldStateEntity>; }[]` — Entities present in both with at least one differing field.

## See Also

[`WorldStateEntity`](WorldStateEntity.md) · [`WorldStateSnapshot`](WorldStateSnapshot.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/world/WorldStateSnapshot.ts#L28`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/world/WorldStateSnapshot.ts#L28)

<!-- END GENERATED -->
