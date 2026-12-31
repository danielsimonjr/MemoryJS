[MemoryJS Reference](../../index.md) / [types](index.md) / isArtifactEntity

# isArtifactEntity

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/types/artifact.ts:136`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/artifact.ts#L136)

**Usage**

```ts
isArtifactEntity(entity)
```

Type guard to check if an entity is an ArtifactEntity.

## Import

```ts
import { isArtifactEntity } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** entity - Value to check
- **Returns:** True if entity has all required ArtifactEntity fields

### TypeScript signatures

```ts
function isArtifactEntity(entity: unknown): entity is ArtifactEntity
```

## Examples

**In[1]:=**
```ts
if (isArtifactEntity(entity)) {
  console.log(entity.toolName); // TypeScript knows this exists
}
```
*Not executed during generation.*

## See Also

[`ArtifactEntity`](ArtifactEntity.md) · [`ArtifactFilter`](ArtifactFilter.md) · [`ArtifactType`](ArtifactType.md) · [`CreateArtifactOptions`](CreateArtifactOptions.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/artifact.ts#L136`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/artifact.ts#L136)

<!-- END GENERATED -->
