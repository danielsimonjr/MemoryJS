[MemoryJS Reference](../../index.md) / [search](index.md) / ParsedTemporalRange

# ParsedTemporalRange

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/TemporalQueryParser.ts:28`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/TemporalQueryParser.ts#L28)

**Usage**

```ts
interface ParsedTemporalRange
```

A resolved temporal range with concrete Date boundaries.

## Import

```ts
import type { ParsedTemporalRange } from '@danielsimonjr/memoryjs';
```

## Details

- This is distinct from the existing `TemporalRange` in `types/types.ts` (which stores ISO strings for query analysis). This type carries actual Date objects ready for comparison against entity timestamps.

### TypeScript signatures

```ts
interface ParsedTemporalRange
```

## Public Members

<a id="member-start"></a>
- `start: Date` — Inclusive start of the temporal range
<a id="member-end"></a>
- `end: Date` — Inclusive end of the temporal range
<a id="member-originalexpression"></a>
- `originalExpression: string` — Original expression that produced this range

## Examples

**In[1]:=**
```ts
const parser = new TemporalQueryParser();
const range = parser.parseTemporalExpression('last hour');
// range.start => ~60 minutes ago
// range.end   => now
```
*Not executed during generation.*

## See Also

[`TemporalQueryParser`](TemporalQueryParser.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/TemporalQueryParser.ts#L28`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/TemporalQueryParser.ts#L28)

<!-- END GENERATED -->
