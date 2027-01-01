[MemoryJS Reference](../../index.md) / [features](index.md) / renderFrontMatter

# renderFrontMatter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrFrontMatter.ts:138`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrFrontMatter.ts#L138)

**Usage**

```ts
renderFrontMatter(values)
```

Write a front matter block. Keys keep insertion order, one per line.

## Import

```ts
import { renderFrontMatter } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** values - Scalars or lists of strings.
- **Returns:** The lines, each ending with `\n`.
- **Throws:** ValidationError when a key is invalid, or a value holds a line separator or a control character.

### TypeScript signatures

```ts
function renderFrontMatter(values: FrontMatterValues): string
```

## See Also

[`FrontMatterParse`](FrontMatterParse.md) · [`FrontMatterValues`](FrontMatterValues.md) · [`parseFrontMatter`](parseFrontMatter.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrFrontMatter.ts#L138`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrFrontMatter.ts#L138)

<!-- END GENERATED -->
