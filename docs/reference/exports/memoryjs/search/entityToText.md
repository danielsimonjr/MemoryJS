[MemoryJS Reference](../../index.md) / [search](index.md) / entityToText

# entityToText

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/search/SemanticSearch.ts:35`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SemanticSearch.ts#L35)

**Usage**

```ts
entityToText(entity)
```

Convert an entity to a text representation for embedding.

## Import

```ts
import { entityToText } from '@danielsimonjr/memoryjs';
```

## Details

- Creates a structured text that captures the entity's key information for generating meaningful embeddings.
- **Param:** entity - Entity to convert
- **Returns:** Text representation suitable for embedding

### TypeScript signatures

```ts
function entityToText(entity: Entity): string
```

## See Also

[`SemanticSearch`](SemanticSearch.md) · [`SemanticSearchOptions`](SemanticSearchOptions.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/SemanticSearch.ts#L35`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SemanticSearch.ts#L35)

<!-- END GENERATED -->
