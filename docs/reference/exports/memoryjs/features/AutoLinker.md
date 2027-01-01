[MemoryJS Reference](../../index.md) / [features](index.md) / AutoLinker

# AutoLinker

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/features/AutoLinker.ts:84`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/AutoLinker.ts#L84)

**Usage**

```ts
new AutoLinker(storage, relationManager, options?)
```

Automatically detects entity mentions in observation text and creates relations.

## Import

```ts
import { AutoLinker } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class AutoLinker
new AutoLinker(storage: IGraphStorage, relationManager: RelationManager, options?: AutoLinkOptions): AutoLinker
```

## Public Members

<a id="member-detectmentions"></a>
- `detectMentions(text: string, knownEntities: readonly Entity[], sourceEntityName?: string, options?: AutoLinkOptions): string[]` — Detect entity mentions in text using word boundary matching. Filters candidates by minNameLength, entity type, and stopwords. Skips self-references (the source entity itself).
<a id="member-linkobservations"></a>
- `linkObservations(entityName: string, observations: string[], options?: AutoLinkOptions): Promise<AutoLinkResult>` — Process observations for an entity and create 'mentions' relations. Scans all provided observations for entity name mentions, checks for existing relations to avoid duplicates, and creates new relations.

## Examples

**In[1]:=**
```ts
const autoLinker = new AutoLinker(entityManager, relationManager, {
  minNameLength: 4,
  caseSensitive: false,
});

// Detect mentions in text
const mentions = autoLinker.detectMentions(
  'Alice works with Bob on Project Apollo',
  knownEntities
);
// Returns: ['Alice', 'Project Apollo'] (if 'Bob' is < minNameLength)

// Process observations and create relations
const result = await autoLinker.linkObservations('Charlie', [
  'Met with Alice to discuss Project Apollo'
]);
```
*Not executed during generation.*

## See Also

[`AutoLinkOptions`](AutoLinkOptions.md) · [`AutoLinkResult`](AutoLinkResult.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/AutoLinker.ts#L84`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/AutoLinker.ts#L84)

<!-- END GENERATED -->
