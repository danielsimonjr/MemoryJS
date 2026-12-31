[MemoryJS Reference](../../index.md) / [agent](index.md) / pgRenderTemplate

# pgRenderTemplate

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/prompts.ts:88`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/prompts.ts#L88)

**Usage**

```ts
pgRenderTemplate(template, bindings)
```

Replace `{identifier}` tokens whose names appear in `bindings`. Literal JSON braces in the refiner output-format block are left intact because they do not match `/\{([a-z_]+)\}/g`.

## Import

```ts
import { pgRenderTemplate } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function pgRenderTemplate(template: string, bindings: Record<string, string>): string
```

## See Also

[`DATA_HANDLING_NOTE`](DATA_HANDLING_NOTE.md) · [`FULL_GRAPH_CONTEXT_DESC`](FULL_GRAPH_CONTEXT_DESC.md) · [`FULL_GRAPH_SOURCE`](FULL_GRAPH_SOURCE.md) · [`GUIDANCE_PROMPT_TEMPLATE`](GUIDANCE_PROMPT_TEMPLATE.md) · [`LOCAL_GRAPH_CONTEXT_DESC`](LOCAL_GRAPH_CONTEXT_DESC.md) · [`LOCAL_GRAPH_SOURCE`](LOCAL_GRAPH_SOURCE.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/prompts.ts#L88`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/prompts.ts#L88)

<!-- END GENERATED -->
