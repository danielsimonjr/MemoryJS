[MemoryJS Reference](../../index.md) / [search](index.md) / QueryLogger

# QueryLogger

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/QueryLogger.ts:24`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QueryLogger.ts#L24)

**Usage**

```ts
new QueryLogger(config?)
```

Query logger that drops events below its level and never lets an output failure reach the search.

## Import

```ts
import { QueryLogger } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class QueryLogger
new QueryLogger(config?: QueryLoggerConfig): QueryLogger
```

## Public Members

<a id="member-static-generatequeryid"></a>
- `static generateQueryId(): string` — Returns a unique query id of the form q_<time>_<12 hex characters>.
<a id="member-isenabled"></a>
- `isEnabled(): boolean` — *Unverified: no doc comment*
<a id="member-logquerystart"></a>
- `logQueryStart(queryId: string, queryText: string, queryType: string): void` — *Unverified: no doc comment*
<a id="member-logqueryend"></a>
- `logQueryEnd(queryId: string, durationMs: number, resultCount: number): void` — *Unverified: no doc comment*
<a id="member-logstage"></a>
- `logStage(queryId: string, stage: string, durationMs: number, metadata?: Record<string, unknown>): void` — *Unverified: no doc comment*
<a id="member-debug"></a>
- `debug(queryId: string, message: string, metadata?: Record<string, unknown>): void` — *Unverified: no doc comment*
<a id="member-info"></a>
- `info(queryId: string, message: string, metadata?: Record<string, unknown>): void` — *Unverified: no doc comment*
<a id="member-warn"></a>
- `warn(queryId: string, message: string, metadata?: Record<string, unknown>): void` — *Unverified: no doc comment*
<a id="member-error"></a>
- `error(queryId: string, message: string, error?: Error): void` — *Unverified: no doc comment*

## See Also

[`QueryLoggerConfig`](QueryLoggerConfig.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/QueryLogger.ts#L24`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QueryLogger.ts#L24)

<!-- END GENERATED -->
