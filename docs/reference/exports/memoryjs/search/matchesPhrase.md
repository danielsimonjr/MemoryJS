[MemoryJS Reference](../../index.md) / [search](index.md) / matchesPhrase

# matchesPhrase

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/search/QueryParser.ts:151`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/QueryParser.ts#L151)

**Usage**

```ts
matchesPhrase(text, terms)
```

Returns true when the lowercased text holds the terms as consecutive words.

## Import

```ts
import { matchesPhrase } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function matchesPhrase(text: string, terms: string[]): boolean
```

## See Also

[`isPrefixPattern`](isPrefixPattern.md) · [`matchesPrefix`](matchesPrefix.md) · [`QueryParser`](QueryParser.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/QueryParser.ts#L151`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/QueryParser.ts#L151)

<!-- END GENERATED -->
