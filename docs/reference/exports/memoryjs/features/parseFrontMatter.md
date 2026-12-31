[MemoryJS Reference](../../index.md) / [features](index.md) / parseFrontMatter

# parseFrontMatter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrFrontMatter.ts:82`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrFrontMatter.ts#L82)

**Usage**

```ts
parseFrontMatter(raw)
```

Parse the raw front matter body of an AMR document. A line `key: value` gives a scalar. A line `key: [a, b, "c, d"]` gives a list. Blank lines and lines that start with `#` are skipped. Any other line gives one warning and is skipped.

## Import

```ts
import { parseFrontMatter } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** raw - Raw front matter, without the `---` lines. Lines are joined with `\n`.
- **Returns:** The values and the warnings.

### TypeScript signatures

```ts
function parseFrontMatter(raw: string): FrontMatterParse
```

## See Also

[`FrontMatterParse`](FrontMatterParse.md) · [`FrontMatterValues`](FrontMatterValues.md) · [`renderFrontMatter`](renderFrontMatter.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrFrontMatter.ts#L82`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrFrontMatter.ts#L82)

<!-- END GENERATED -->
