[MemoryJS Reference](../../index.md) / [types](index.md) / CreateArtifactOptions

# CreateArtifactOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/artifact.ts:47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/artifact.ts#L47)

**Usage**

```ts
interface CreateArtifactOptions
```

Options for creating a new artifact.

## Import

```ts
import type { CreateArtifactOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface CreateArtifactOptions
```

## Public Members

<a id="member-content"></a>
- `content: string` — The artifact content stored as an entity observation
<a id="member-toolname"></a>
- `toolName: string` — Name of the tool or source that produced this artifact
<a id="member-artifacttype"></a>
- `artifactType: ArtifactType` — Category of artifact for structured filtering
<a id="member-description"></a>
- `description?: string` — Optional human-readable description registered in RefIndex
<a id="member-sessionid"></a>
- `sessionId?: string` — Session context for grouping related artifacts
<a id="member-taskid"></a>
- `taskId?: string` — Task context for grouping related artifacts

## Examples

**In[1]:=**
```ts
const artifact = await manager.createArtifact({
  content: '{"status": 200, "data": [...]}',
  toolName: 'fetch',
  artifactType: 'api_response',
  description: 'GitHub API response for issues',
  sessionId: 'session_abc123',
});
// artifact.name === 'fetch-2026-03-24-a3f2'
```
*Not executed during generation.*

## See Also

[`ArtifactEntity`](ArtifactEntity.md) · [`ArtifactFilter`](ArtifactFilter.md) · [`ArtifactType`](ArtifactType.md) · [`isArtifactEntity`](isArtifactEntity.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/artifact.ts#L47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/artifact.ts#L47)

<!-- END GENERATED -->
