[MemoryJS Reference](../../index.md) / [types](index.md) / ArtifactType

# ArtifactType

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/artifact.ts:24`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/artifact.ts#L24)

**Usage**

```ts
type ArtifactType
```

Discriminated union of supported artifact categories.

## Import

```ts
import type { ArtifactType } from '@danielsimonjr/memoryjs';
```

## Details

- tool_output:    Output produced by an agent tool invocation
- code_snippet:   A fragment of code extracted or generated
- api_response:   Raw or parsed HTTP/API response body
- search_result:  Results from a search operation
- file_content:   Content read from a file
- user_input:     Direct input supplied by the user

### TypeScript signatures

```ts
type ArtifactType =
  | 'tool_output'
  | 'code_snippet'
  | 'api_response'
  | 'search_result'
  | 'file_content'
  | 'user_input';
```

## See Also

[`ArtifactEntity`](ArtifactEntity.md) · [`ArtifactFilter`](ArtifactFilter.md) · [`CreateArtifactOptions`](CreateArtifactOptions.md) · [`isArtifactEntity`](isArtifactEntity.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/artifact.ts#L24`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/artifact.ts#L24)

<!-- END GENERATED -->
