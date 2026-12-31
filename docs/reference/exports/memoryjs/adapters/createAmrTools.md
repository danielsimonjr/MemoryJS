[MemoryJS Reference](../../index.md) / [adapters](index.md) / createAmrTools

# createAmrTools

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/adapters/AmrToolAdapter.ts:92`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/adapters/AmrToolAdapter.ts#L92)

**Usage**

```ts
createAmrTools(ctx, deps)
```

Build the AMR tool set over a context and one fixed root.

## Import

```ts
import { createAmrTools } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** ctx - Context whose storage the export and import read.
- **Param:** deps - The root, the write switch and the namespace.
- **Returns:** The tool set.

## TypeScript Signatures

```ts
function createAmrTools(ctx: ManagerContext, deps: AmrToolDeps): AmrToolSet
```

## Examples

**In[1]:=**
```ts
const tools = createAmrTools(ctx, { root: '/notes/memory', allowWrite: false });
const out = await tools.call('amr.check', {});
```
*Not executed during generation.*

## See Also

[`AmrToolDeps`](AmrToolDeps.md) · [`AmrToolDescriptor`](AmrToolDescriptor.md) · [`AmrToolResult`](AmrToolResult.md) · [`AmrToolSet`](AmrToolSet.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/AmrToolAdapter.ts#L92`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/adapters/AmrToolAdapter.ts#L92)

<!-- END GENERATED -->
