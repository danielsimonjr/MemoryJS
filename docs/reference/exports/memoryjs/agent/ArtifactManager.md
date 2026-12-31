[MemoryJS Reference](../../index.md) / [agent](index.md) / ArtifactManager

# ArtifactManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/ArtifactManager.ts:94`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ArtifactManager.ts#L94)

**Usage**

```ts
new ArtifactManager(storage, entityManager, refIndex)
```

Manages artifact entities with stable RefIndex-backed naming.

## Import

```ts
import { ArtifactManager } from '@danielsimonjr/memoryjs';
```

## Details

- Accepts an `IGraphStorage` for direct entity persistence (bypassing the Zod- validated `EntityManager.createEntities()` which only accepts base Entity fields) and an `EntityManager` for its `registerRef` / `resolveRef` methods.

## TypeScript Signatures

```ts
class ArtifactManager
new ArtifactManager(storage: IGraphStorage, entityManager: EntityManager, refIndex: RefIndex): ArtifactManager
```

## Public Members

<a id="member-refindex"></a>
- `readonly refIndex: RefIndex` — *Unverified: no doc comment*
<a id="member-createartifact"></a>
- `createArtifact(options: CreateArtifactOptions): Promise<ArtifactEntity>` — Create an artifact entity and register a stable ref in one atomic call.  The entity name is generated as `${toolName}-${YYYY-MM-DD}-${shortId}`. An identical ref string is registered in the RefIndex. On the rare chance of a shortId collision, a new ID is generated (up to 10 attempts) before throwing.
<a id="member-getartifact"></a>
- `getArtifact(ref: string): Promise<ArtifactEntity | null>` — Retrieve an artifact by its stable ref (entity name).
<a id="member-listartifacts"></a>
- `listArtifacts(filter?: ArtifactFilter): Promise<ArtifactEntity[]>` — List all artifacts, with optional filtering.  Filtering is applied in-memory after loading all entities from storage.

## Examples

**In[1]:=**
```ts
const manager = new ArtifactManager(storage, ctx.entityManager, ctx.refIndex);

const artifact = await manager.createArtifact({
  content: 'echo hello',
  toolName: 'bash',
  artifactType: 'tool_output',
  description: 'Shell command executed in step 3',
});

// Later, retrieve by stable ref
const same = await manager.getArtifact(artifact.name);
```
*Not executed during generation.*

## See Also

[`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md) · [`AccountantState`](AccountantState.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ArtifactManager.ts#L94`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ArtifactManager.ts#L94)

<!-- END GENERATED -->
