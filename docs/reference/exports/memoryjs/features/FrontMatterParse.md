[MemoryJS Reference](../../index.md) / [features](index.md) / FrontMatterParse

# FrontMatterParse

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/AmrFrontMatter.ts:15`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrFrontMatter.ts#L15)

**Usage**

```ts
interface FrontMatterParse
```

Result of parseFrontMatter.

## Import

```ts
import type { FrontMatterParse } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface FrontMatterParse
```

## Public Members

<a id="member-values"></a>
- `values: FrontMatterValues` — Parsed values, in document order. A repeated key keeps its last value.
<a id="member-warnings"></a>
- `warnings: string[]` — One warning per skipped line or repeated key. Each warning names its line number.

## See Also

[`FrontMatterValues`](FrontMatterValues.md) · [`parseFrontMatter`](parseFrontMatter.md) · [`renderFrontMatter`](renderFrontMatter.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrFrontMatter.ts#L15`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrFrontMatter.ts#L15)

<!-- END GENERATED -->
