[MemoryJS Reference](../../index.md) / [features](index.md) / AutoLinkOptions

# AutoLinkOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/AutoLinker.ts:18`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/AutoLinker.ts#L18)

**Usage**

```ts
interface AutoLinkOptions
```

Configuration options for auto-linking behavior.

## Import

```ts
import type { AutoLinkOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AutoLinkOptions
```

## Public Members

<a id="member-minnamelength"></a>
- `minNameLength?: number` — Minimum entity name length to consider for matching (default: 4 characters)
<a id="member-allowedentitytypes"></a>
- `allowedEntityTypes?: string[]` — Only link entities of these types (default: all types)
<a id="member-excludedentitytypes"></a>
- `excludedEntityTypes?: string[]` — Never link entities of these types
<a id="member-casesensitive"></a>
- `caseSensitive?: boolean` — Whether matching is case-sensitive (default: false)
<a id="member-createrelationtype"></a>
- `createRelationType?: string` — Relation type to create for mentions (default: 'mentions')

## See Also

[`AutoLinker`](AutoLinker.md) · [`AutoLinkResult`](AutoLinkResult.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/AutoLinker.ts#L18`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/AutoLinker.ts#L18)

<!-- END GENERATED -->
