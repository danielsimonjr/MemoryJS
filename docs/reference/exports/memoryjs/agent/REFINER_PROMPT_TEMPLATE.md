[MemoryJS Reference](../../index.md) / [agent](index.md) / REFINER_PROMPT_TEMPLATE

# REFINER_PROMPT_TEMPLATE

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/prompts.ts:23`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/prompts.ts#L23)

**Usage**

```ts
REFINER_PROMPT_TEMPLATE
```

Paper refiner prompt (self-evolution).

## Import

```ts
import { REFINER_PROMPT_TEMPLATE } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
const REFINER_PROMPT_TEMPLATE: "You are an expert cognitive architect optimizing a Procedural Graph for an intelligent agent. The Procedural Graph encodes structured procedural guidance.\nTask context: {task_description}\nRefinement mode: {mode}\nAvailable Tool Actions (the agent can only execute these actions): {available_tools_list}\nRecent execution trajectories: {attempts_block}\nCurrent Procedural Graph representation: ...
```

## See Also

[`DATA_HANDLING_NOTE`](DATA_HANDLING_NOTE.md) · [`FULL_GRAPH_CONTEXT_DESC`](FULL_GRAPH_CONTEXT_DESC.md) · [`FULL_GRAPH_SOURCE`](FULL_GRAPH_SOURCE.md) · [`GUIDANCE_PROMPT_TEMPLATE`](GUIDANCE_PROMPT_TEMPLATE.md) · [`LOCAL_GRAPH_CONTEXT_DESC`](LOCAL_GRAPH_CONTEXT_DESC.md) · [`LOCAL_GRAPH_SOURCE`](LOCAL_GRAPH_SOURCE.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/prompts.ts#L23`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/prompts.ts#L23)

<!-- END GENERATED -->
