[MemoryJS Reference](../../index.md) / [features](index.md) / Contradiction

# Contradiction

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/ContradictionDetector.ts:18`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/ContradictionDetector.ts#L18)

**Usage**

```ts
interface Contradiction
```

A pair of observations that are semantically close but not identical.

## Import

```ts
import type { Contradiction } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface Contradiction
```

## Public Members

<a id="member-existingobservation"></a>
- `existingObservation: string` — Existing observation on the entity
<a id="member-newobservation"></a>
- `newObservation: string` — New observation attempting to be added
<a id="member-similarity"></a>
- `similarity: number` — Cosine similarity score (0-1)

## See Also

[`ContradictionDetector`](ContradictionDetector.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md) · [`AmrBatchResult`](AmrBatchResult.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/ContradictionDetector.ts#L18`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/ContradictionDetector.ts#L18)

<!-- END GENERATED -->
