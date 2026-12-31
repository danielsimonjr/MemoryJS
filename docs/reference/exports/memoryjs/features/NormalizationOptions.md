[MemoryJS Reference](../../index.md) / [features](index.md) / NormalizationOptions

# NormalizationOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/ObservationNormalizer.ts:15`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/ObservationNormalizer.ts#L15)

**Usage**

```ts
interface NormalizationOptions
```

Options for observation normalization.

## Import

```ts
import type { NormalizationOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface NormalizationOptions
```

## Public Members

<a id="member-resolvecoreferences"></a>
- `resolveCoreferences?: boolean` — Resolve pronouns to entity names
<a id="member-anchortimestamps"></a>
- `anchorTimestamps?: boolean` — Convert relative dates to absolute dates
<a id="member-extractkeywords"></a>
- `extractKeywords?: boolean` — Extract and tag keywords
<a id="member-referencedate"></a>
- `referenceDate?: Date` — Reference date for relative date conversion (default: now)

## See Also

[`NormalizationResult`](NormalizationResult.md) · [`ObservationNormalizer`](ObservationNormalizer.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/ObservationNormalizer.ts#L15`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/ObservationNormalizer.ts#L15)

<!-- END GENERATED -->
