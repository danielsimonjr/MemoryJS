[MemoryJS Reference](../../index.md) / [search](index.md) / QueryLoggerConfig

# QueryLoggerConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/QueryLogger.ts:13`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QueryLogger.ts#L13)

**Usage**

```ts
interface QueryLoggerConfig
```

Configuration of a QueryLogger; unset fields read the MEMORY_QUERY_LOG* environment variables.

## Import

```ts
import type { QueryLoggerConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface QueryLoggerConfig
```

## Public Members

<a id="member-level"></a>
- `level?: LogLevel` — *Unverified: no doc comment*
<a id="member-console"></a>
- `console?: boolean` — *Unverified: no doc comment*
<a id="member-filepath"></a>
- `filePath?: string` — *Unverified: no doc comment*
<a id="member-callback"></a>
- `callback?: ((entry: QueryLogEntry) => void)` — *Unverified: no doc comment*
<a id="member-timestamps"></a>
- `timestamps?: boolean` — *Unverified: no doc comment*

## See Also

[`QueryLogger`](QueryLogger.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/QueryLogger.ts#L13`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QueryLogger.ts#L13)

<!-- END GENERATED -->
