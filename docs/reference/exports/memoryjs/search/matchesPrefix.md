[MemoryJS Reference](../../index.md) / [search](index.md) / matchesPrefix

# matchesPrefix

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/search/QueryParser.ts:166`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/QueryParser.ts#L166)

**Usage**

```ts
matchesPrefix(text, pattern)
```

Returns true when the text starts with the pattern minus its last character, ignoring case.

## Import

```ts
import { matchesPrefix } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function matchesPrefix(text: string, pattern: string): boolean
```

## See Also

[`isPrefixPattern`](isPrefixPattern.md) · [`matchesPhrase`](matchesPhrase.md) · [`QueryParser`](QueryParser.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/QueryParser.ts#L166`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/QueryParser.ts#L166)

<!-- END GENERATED -->
