[MemoryJS Reference](../../index.md) / [features](index.md) / SemanticForget

# SemanticForget

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/features/SemanticForget.ts:45`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/SemanticForget.ts#L45)

**Usage**

```ts
new SemanticForget(storage, observationManager, entityManager, semanticSearch?, auditLog?)
```

Deletes an observation by its content.

## Import

```ts
import { SemanticForget } from '@danielsimonjr/memoryjs';
```

## Details

- An exact text match runs first. If no entity holds the exact text and semantic search is available, the best match at or above the threshold is deleted. An entity with no observations left is deleted. Each deletion goes to the audit log when one is configured.

### TypeScript signatures

```ts
class SemanticForget
new SemanticForget(storage: GraphStorage, observationManager: ObservationManager, entityManager: EntityManager, semanticSearch?: SemanticSearch, auditLog?: AuditLog): SemanticForget
```

## Public Members

<a id="member-forgetbycontent"></a>
- `forgetByContent(content: string, options?: SemanticForgetOptions): Promise<SemanticForgetResult>` — *Unverified: no doc comment*

## See Also

[`SemanticForgetOptions`](SemanticForgetOptions.md) · [`SemanticForgetResult`](SemanticForgetResult.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/SemanticForget.ts#L45`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/SemanticForget.ts#L45)

<!-- END GENERATED -->
