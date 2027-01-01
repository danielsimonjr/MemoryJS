[MemoryJS Reference](../../index.md) / [features](index.md) / ArchiveCriteria

# ArchiveCriteria

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/ArchiveManager.ts:34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/ArchiveManager.ts#L34)

**Usage**

```ts
interface ArchiveCriteria
```

Criteria for archiving entities.

## Import

```ts
import type { ArchiveCriteria } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ArchiveCriteria
```

## Public Members

<a id="member-olderthan"></a>
- `olderThan?: string` — Entities older than this date (ISO 8601)
<a id="member-importancelessthan"></a>
- `importanceLessThan?: number` — Entities with importance less than this value
<a id="member-tags"></a>
- `tags?: string[]` — Entities with any of these tags

## See Also

[`ArchiveManager`](ArchiveManager.md) · [`ArchiveOptions`](ArchiveOptions.md) · [`ArchiveResult`](ArchiveResult.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/ArchiveManager.ts#L34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/ArchiveManager.ts#L34)

<!-- END GENERATED -->
