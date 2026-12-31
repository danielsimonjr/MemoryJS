[MemoryJS Reference](../../index.md) / [agent](index.md) / ReconstructiveBacking

# ReconstructiveBacking

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/reconstruction/MemoryGraphBridge.ts:40`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/reconstruction/MemoryGraphBridge.ts#L40)

**Usage**

```ts
interface ReconstructiveBacking
```

The live-store dependencies the bridge writes through. Satisfied by the `ManagerContext` managers (`entityManager`, `relationManager`, `semanticSearch`) or by test doubles.

## Import

```ts
import type { ReconstructiveBacking } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ReconstructiveBacking
```

## Public Members

<a id="member-createentities"></a>
- `createEntities(entities: Entity[]): Promise<unknown>` — Persist entities (existing names are skipped by `EntityManager`).
<a id="member-createrelations"></a>
- `createRelations(relations: Relation[]): Promise<unknown>` — Persist relations.
<a id="member-similarity"></a>
- `similarity(a: string, b: string): Promise<number>` — Optional semantic similarity in `[0, 1]` for routing/answer ranking.
<a id="member-indexentity"></a>
- `indexEntity(entity: Entity): Promise<unknown>` — Optional: index a freshly-created entity for semantic search.
<a id="member-sessionid"></a>
- `sessionId?: string` — Session id used to scope episodes onto the timeline. Default `mragent`.

## See Also

[`BridgePersistResult`](BridgePersistResult.md) · [`MemoryGraphBridge`](MemoryGraphBridge.md) · [`TOPIC_SUMMARIZES`](TOPIC_SUMMARIZES.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/reconstruction/MemoryGraphBridge.ts#L40`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/reconstruction/MemoryGraphBridge.ts#L40)

<!-- END GENERATED -->
