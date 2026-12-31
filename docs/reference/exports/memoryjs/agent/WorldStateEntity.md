[MemoryJS Reference](../../index.md) / [agent](index.md) / WorldStateEntity

# WorldStateEntity

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/world/WorldStateSnapshot.ts:12`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/world/WorldStateSnapshot.ts#L12)

**Usage**

```ts
interface WorldStateEntity
```

Snapshot of one entity's state — only the fields that drive change detection.

## Import

```ts
import type { WorldStateEntity } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface WorldStateEntity
```

## Public Members

<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-entitytype"></a>
- `entityType: string` — *Unverified: no doc comment*
<a id="member-importance"></a>
- `importance?: number` — Importance score [0, 10].
<a id="member-confidence"></a>
- `confidence?: number` — Confidence [0, 1].
<a id="member-observationcount"></a>
- `observationCount: number` — Number of observations attached to this entity at snapshot time.
<a id="member-tags"></a>
- `tags: string[]` — Tags at snapshot time.
<a id="member-lastmodified"></a>
- `lastModified?: string` — Last-modified timestamp.

## See Also

[`WorldStateChange`](WorldStateChange.md) · [`WorldStateSnapshot`](WorldStateSnapshot.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/world/WorldStateSnapshot.ts#L12`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/world/WorldStateSnapshot.ts#L12)

<!-- END GENERATED -->
