[MemoryJS Reference](../../index.md) / [search](index.md) / QueryParser

# QueryParser

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/QueryParser.ts:127`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QueryParser.ts#L127)

**Usage**

```ts
new QueryParser()
```

Parses search query strings into QueryNode trees.

## Import

```ts
import { QueryParser } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class QueryParser
new QueryParser(): QueryParser
```

## Public Members

<a id="member-parse"></a>
- `parse(query: string): QueryNode` — Parses a query string; OR binds weaker than AND, a leading NOT negates, and plain tokens join with AND.
<a id="member-hasadvancedoperators"></a>
- `hasAdvancedOperators(query: string): boolean` — Returns true when the query uses quotes, wildcards, a field prefix or a boolean operator.

## See Also

[`isPrefixPattern`](isPrefixPattern.md) · [`matchesPhrase`](matchesPhrase.md) · [`matchesPrefix`](matchesPrefix.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/QueryParser.ts#L127`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QueryParser.ts#L127)

<!-- END GENERATED -->
