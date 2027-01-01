[MemoryJS Reference](../../index.md) / [features](index.md) / SemanticForgetResult

# SemanticForgetResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/SemanticForget.ts:20`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/SemanticForget.ts#L20)

**Usage**

```ts
interface SemanticForgetResult
```

Result of a forget call: the match method, the deleted observations and entities, and the similarity for a semantic match.

## Import

```ts
import type { SemanticForgetResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SemanticForgetResult
```

## Public Members

<a id="member-method"></a>
- `method: "exact" | "not_found" | "semantic"` — *Unverified: no doc comment*
<a id="member-deletedobservations"></a>
- `deletedObservations: { entityName: string; observation: string; }[]` — *Unverified: no doc comment*
<a id="member-deletedentities"></a>
- `deletedEntities: string[]` — *Unverified: no doc comment*
<a id="member-similarity"></a>
- `similarity?: number` — *Unverified: no doc comment*

## See Also

[`SemanticForget`](SemanticForget.md) · [`SemanticForgetOptions`](SemanticForgetOptions.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/SemanticForget.ts#L20`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/SemanticForget.ts#L20)

<!-- END GENERATED -->
