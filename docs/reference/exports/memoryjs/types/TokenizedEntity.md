[MemoryJS Reference](../../index.md) / [types](index.md) / TokenizedEntity

# TokenizedEntity

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:449`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L449)

**Usage**

```ts
interface TokenizedEntity
```

Phase 4 Sprint 2: Represents a pre-tokenized entity for search optimization.

## Import

```ts
import type { TokenizedEntity } from '@danielsimonjr/memoryjs';
```

## Details

- Used by RankedSearch fallback token cache to avoid repeated tokenization.

### TypeScript signatures

```ts
interface TokenizedEntity
```

## Public Members

<a id="member-entity"></a>
- `entity: Entity` — The original entity
<a id="member-tokens"></a>
- `tokens: string[]` — Array of tokens from the entity text
<a id="member-tokenset"></a>
- `tokenSet: Set<string>` — Set of unique tokens for fast lookup
<a id="member-text"></a>
- `text: string` — Combined text from entity fields (for TF calculation)

## Examples

**In[1]:=**
```ts
const tokenized: TokenizedEntity = {
  entity: { name: "Alice", entityType: "person", observations: ["Developer"] },
  tokens: ["alice", "person", "developer"],
  tokenSet: new Set(["alice", "person", "developer"])
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L449`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L449)

<!-- END GENERATED -->
