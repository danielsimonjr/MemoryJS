[MemoryJS Reference](../../index.md) / [adapters](index.md) / createRecursaTools

# createRecursaTools

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/adapters/RecursaToolAdapter.ts:119`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/RecursaToolAdapter.ts#L119)

**Usage**

```ts
createRecursaTools(ctx, deps?)
```

Build the tool set over a context. Each call of a tool builds its own learning loop, so the returned set holds no state and is safe to share.

## Import

```ts
import { createRecursaTools } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** ctx - Context whose managers the tools call.
- **Param:** deps - Optional solver, judge, LLM, interaction log, publish directory and byte budget.
- **Returns:** The tool set.

### TypeScript signatures

```ts
function createRecursaTools(ctx: ManagerContext, deps?: RecursaToolDeps): RecursaToolSet
```

## Examples

**In[1]:=**
```ts
const tools = createRecursaTools(ctx, { publishDir: './skills' });
const out = await tools.call('recursa.knowledge.load', { role: 'solver', taskHint: 'ledger totals' });
```
*Not executed during generation.*

## See Also

[`RecursaToolDeps`](RecursaToolDeps.md) · [`RecursaToolDescriptor`](RecursaToolDescriptor.md) · [`RecursaToolSet`](RecursaToolSet.md) · [`AmrToolDeps`](AmrToolDeps.md) · [`AmrToolDescriptor`](AmrToolDescriptor.md) · [`AmrToolResult`](AmrToolResult.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/RecursaToolAdapter.ts#L119`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/RecursaToolAdapter.ts#L119)

<!-- END GENERATED -->
