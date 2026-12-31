[MemoryJS Reference](../../index.md) / [agent](index.md) / MemoryFormatter

# MemoryFormatter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/MemoryFormatter.ts:47`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/MemoryFormatter.ts#L47)

**Usage**

```ts
new MemoryFormatter(config)
```

Formats memories for LLM consumption.

## Import

```ts
import { MemoryFormatter } from '@danielsimonjr/memoryjs';
```

## Details

- Provides multiple output formats optimized for different use cases: - Prompt format: Human-readable text for inclusion in prompts - JSON format: Structured data for tool use - Compact format: Minimal tokens for constrained contexts

## TypeScript Signatures

```ts
class MemoryFormatter
new MemoryFormatter(config?: MemoryFormatterConfig): MemoryFormatter
```

## Public Members

<a id="member-formatforprompt"></a>
- `formatForPrompt(memories: AgentEntity[], options?: { maxTokens?: number; header?: string; separator?: string; }): string` — Format memories as text for LLM prompts.
<a id="member-formatsinglememory"></a>
- `formatSingleMemory(memory: AgentEntity): string` — Format a single memory entry.
<a id="member-formatasjson"></a>
- `formatAsJSON(contextPackage: ContextPackage, options?: { includeBreakdown?: boolean; includeSuggestions?: boolean; compact?: boolean; }): object` — Format memories as JSON for tool use.
<a id="member-memorytojson"></a>
- `memoryToJSON(memory: AgentEntity): object` — Convert a single memory to JSON format.
<a id="member-formatcompact"></a>
- `formatCompact(memories: AgentEntity[], maxTokens: number): string` — Format memories in minimal token format. Useful for very constrained contexts.
<a id="member-formatbytype"></a>
- `formatByType(memories: AgentEntity[]): string` — Format memories grouped by type.
<a id="member-formatsummary"></a>
- `formatSummary(contextPackage: ContextPackage): string` — Format memories as a summary.
<a id="member-formatwithsaliencebudget"></a>
- `formatWithSalienceBudget(memories: AgentEntity[], salienceScores: Map<string, number>, totalTokenBudget: number, options?: { separator?: string; header?: string; }): string` — Format memories with token space allocated proportionally to salience score.  Rather than truncating at a hard cut-off, this method distributes the available token budget across memories in proportion to their salience scores. High-salience memories get more tokens; low-salience memories may be trimmed or dropped entirely when the budget is tight.  Algorithm: 1. Normalise salience scores to a probability distribution (sum = 1). 2. Allocate `score_i / total * totalTokenBudget` tokens per memory. 3. Format each memory; truncate observations to fit its allocation. 4. Return the concatenated result.  Memories with zero or missing salience score receive an equal share of the remainder.
<a id="member-formatsinglememorywithbudget"></a>
- `formatSingleMemoryWithBudget(memory: AgentEntity, tokenBudget: number): string` — Format a single memory constrained to a token budget.  Observations are included one-by-one until the budget is exhausted. The memory header (name + type) is always included if it fits.
<a id="member-estimatetokencount"></a>
- `estimateTokenCount(text: string): number` — Estimate token count for text. Exposed as public for use in salience budget allocation tests.
<a id="member-getconfig"></a>
- `getConfig(): Readonly<Required<MemoryFormatterConfig>>` — Get current configuration.

## Examples

**In[1]:=**
```ts
const formatter = new MemoryFormatter();
const promptText = formatter.formatForPrompt(memories, { maxTokens: 1000 });
const jsonData = formatter.formatAsJSON(contextPackage);
```
*Not executed during generation.*

## See Also

[`MemoryFormatterConfig`](MemoryFormatterConfig.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/MemoryFormatter.ts#L47`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/MemoryFormatter.ts#L47)

<!-- END GENERATED -->
