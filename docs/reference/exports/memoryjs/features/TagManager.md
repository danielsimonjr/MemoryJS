[MemoryJS Reference](../../index.md) / [features](index.md) / TagManager

# TagManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/features/TagManager.ts:20`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/TagManager.ts#L20)

**Usage**

```ts
new TagManager(tagAliasesFilePath)
```

Manages tag alias system for synonym mapping.

## Import

```ts
import { TagManager } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class TagManager
new TagManager(tagAliasesFilePath: string): TagManager
```

## Public Members

<a id="member-resolvetag"></a>
- `resolveTag(tag: string): Promise<string>` — Resolve a tag through aliases to get its canonical form. This method follows the alias chain to find the canonical (main) tag name. All tags are normalized to lowercase for consistency. If the tag has no alias, it returns the tag itself as canonical.
<a id="member-addtagalias"></a>
- `addTagAlias(alias: string, canonical: string, description?: string): Promise<TagAlias>` — Add a tag alias (synonym mapping). Creates a mapping from an alias (synonym) to a canonical (main) tag. This enables flexible tagging where users can use different terms that all resolve to the same canonical tag. Validation rules: - Prevents duplicate aliases (same alias can't map to different canonicals) - Prevents chained aliases (alias must point to canonical, not another alias) - All tags are normalized to lowercase
<a id="member-listtagaliases"></a>
- `listTagAliases(): Promise<TagAlias[]>` — List all tag aliases.
<a id="member-removetagalias"></a>
- `removeTagAlias(alias: string): Promise<boolean>` — Remove a tag alias.
<a id="member-getaliasesfortag"></a>
- `getAliasesForTag(canonicalTag: string): Promise<string[]>` — Get all aliases (synonyms) for a canonical tag. Returns all alias names that resolve to the specified canonical tag. Useful for discovering alternative names users might use for a tag. The canonical tag name is normalized to lowercase.

## See Also

[`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md) · [`AmrBatchResult`](AmrBatchResult.md) · [`AmrCheckOptions`](AmrCheckOptions.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/TagManager.ts#L20`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/TagManager.ts#L20)

<!-- END GENERATED -->
