[MemoryJS Reference](../../index.md) / [features](index.md) / AutoLinkResult

# AutoLinkResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/AutoLinker.ts:34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/AutoLinker.ts#L34)

**Usage**

```ts
interface AutoLinkResult
```

Result of an auto-link operation.

## Import

```ts
import type { AutoLinkResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AutoLinkResult
```

## Public Members

<a id="member-sourceentity"></a>
- `sourceEntity: string` — Name of the entity whose observations were scanned
<a id="member-mentionedentities"></a>
- `mentionedEntities: string[]` — Names of entities that were mentioned in observations
<a id="member-relationscreated"></a>
- `relationsCreated: number` — Number of new relations created (excludes duplicates)

## See Also

[`AutoLinker`](AutoLinker.md) · [`AutoLinkOptions`](AutoLinkOptions.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/AutoLinker.ts#L34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/AutoLinker.ts#L34)

<!-- END GENERATED -->
