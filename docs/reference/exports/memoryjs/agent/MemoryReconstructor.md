[MemoryJS Reference](../../index.md) / [agent](index.md) / MemoryReconstructor

# MemoryReconstructor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/reconstruction/MemoryReconstructor.ts:78`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/reconstruction/MemoryReconstructor.ts#L78)

**Usage**

```ts
new MemoryReconstructor(graph, llm, similarityFn)
```

Answers a query by multi-step traversal of the Cue-Tag-Content graph.

## Import

```ts
import { MemoryReconstructor } from '@danielsimonjr/memoryjs';
```

## Details

- Each step selects traversal actions, runs them, and adds the useful evidence to the context. The loop stops at the step limit or when enough evidence exists.

## TypeScript Signatures

```ts
class MemoryReconstructor
new MemoryReconstructor(graph: CueTagContentGraph, llm?: LLMProvider, similarityFn?: (query: string, text: string) => Promise<number>): MemoryReconstructor
```

## Public Members

<a id="member-reconstruct"></a>
- `reconstruct(query: string, options?: ReconstructionOptions): Promise<ReconstructionResult>` — Run active reconstruction for a query (Algorithm 1).

## See Also

[`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md) · [`AccountantState`](AccountantState.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/reconstruction/MemoryReconstructor.ts#L78`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/reconstruction/MemoryReconstructor.ts#L78)

<!-- END GENERATED -->
