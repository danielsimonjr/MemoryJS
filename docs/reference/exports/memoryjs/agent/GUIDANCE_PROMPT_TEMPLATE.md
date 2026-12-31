[MemoryJS Reference](../../index.md) / [agent](index.md) / GUIDANCE_PROMPT_TEMPLATE

# GUIDANCE_PROMPT_TEMPLATE

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/prompts.ts:15`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/prompts.ts#L15)

**Usage**

```ts
GUIDANCE_PROMPT_TEMPLATE
```

Paper guidance-generation prompt (local subgraph; default).

## Import

```ts
import { GUIDANCE_PROMPT_TEMPLATE } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
const GUIDANCE_PROMPT_TEMPLATE: "You are an expert cognitive architect and execution guide for an AI agent solving the task: {task_description}\nHere is {graph_context_desc}: {subgraph_summary}\nHere is the current active query / observation: {query}\nHere is the agent's recent execution trajectory: {recent_context}\nAnalyze this {graph_source} in the context of the agent's current progress. Using the condition, guidance, and...
```

## See Also

[`DATA_HANDLING_NOTE`](DATA_HANDLING_NOTE.md) · [`FULL_GRAPH_CONTEXT_DESC`](FULL_GRAPH_CONTEXT_DESC.md) · [`FULL_GRAPH_SOURCE`](FULL_GRAPH_SOURCE.md) · [`LOCAL_GRAPH_CONTEXT_DESC`](LOCAL_GRAPH_CONTEXT_DESC.md) · [`LOCAL_GRAPH_SOURCE`](LOCAL_GRAPH_SOURCE.md) · [`pgRenderTemplate`](pgRenderTemplate.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/prompts.ts#L15`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/prompts.ts#L15)

<!-- END GENERATED -->
