[MemoryJS Reference](../../index.md) / [search](index.md) / TemporalQueryParser

# TemporalQueryParser

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/TemporalQueryParser.ts:70`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/TemporalQueryParser.ts#L70)

**Usage**

```ts
new TemporalQueryParser()
```

Parses natural language temporal expressions into concrete date ranges.

## Import

```ts
import { TemporalQueryParser } from '@danielsimonjr/memoryjs';
```

## Details

- Uses the in-repo English date parser for natural language dates, with a set of custom patterns for common relative expressions.
- Supported expressions (examples):
- "10 minutes ago"
- "last hour" / "past hour"
- "since yesterday"
- "last week" / "past week"
- "last month"
- "this week" / "this month" / "this year"
- "between Monday and Wednesday"
- "in the past 3 days"
- Any expression the English date parser accepts (tomorrow, next Friday, ISO dates and instants, month-name dates, clock times, and ranges)

### TypeScript signatures

```ts
class TemporalQueryParser
new TemporalQueryParser(): TemporalQueryParser
```

## Public Members

<a id="member-parsetemporalexpression"></a>
- `parseTemporalExpression(text: string, referenceDate?: Date): ParsedTemporalRange | undefined` — Parse a natural language temporal expression into a date range.
<a id="member-parsetemporalexpressionasync"></a>
- `parseTemporalExpressionAsync(text: string, referenceDate?: Date): Promise<ParsedTemporalRange | undefined>` — Async variant of parseTemporalExpression. The in-repo parser needs no module loading, so this resolves immediately; it stays async for API compatibility with callers that awaited the previous lazily-loaded parser.

## Examples

**In[1]:=**
```ts
const parser = new TemporalQueryParser();

// Relative range
const r1 = parser.parseTemporalExpression('last hour');
console.log(r1?.start, r1?.end);

// Between expression
const r2 = parser.parseTemporalExpression('between Monday and Wednesday');

// Single point → range [parsed, now]
const r3 = parser.parseTemporalExpression('since yesterday');
```
*Not executed during generation.*

## See Also

[`ParsedTemporalRange`](ParsedTemporalRange.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/TemporalQueryParser.ts#L70`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/TemporalQueryParser.ts#L70)

<!-- END GENERATED -->
