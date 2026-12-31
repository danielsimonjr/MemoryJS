[MemoryJS Reference](../../index.md) / [types](index.md) / ArtifactFilter

# ArtifactFilter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/artifact.ts:112`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/artifact.ts#L112)

**Usage**

```ts
interface ArtifactFilter
```

Filter options for listing artifacts.

## Import

```ts
import type { ArtifactFilter } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ArtifactFilter
```

## Public Members

<a id="member-toolname"></a>
- `toolName?: string` — Filter by originating tool name
<a id="member-artifacttype"></a>
- `artifactType?: ArtifactType` — Filter by artifact category
<a id="member-since"></a>
- `since?: Date` — Only return artifacts created at or after this date

## Examples

**In[1]:=**
```ts
const results = await manager.listArtifacts({
  toolName: 'bash',
  artifactType: 'tool_output',
  since: new Date('2026-03-24'),
});
```
*Not executed during generation.*

## See Also

[`ArtifactEntity`](ArtifactEntity.md) · [`ArtifactType`](ArtifactType.md) · [`CreateArtifactOptions`](CreateArtifactOptions.md) · [`isArtifactEntity`](isArtifactEntity.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/artifact.ts#L112`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/artifact.ts#L112)

<!-- END GENERATED -->
