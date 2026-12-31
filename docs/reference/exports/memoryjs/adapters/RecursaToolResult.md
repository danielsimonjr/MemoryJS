[MemoryJS Reference](../../index.md) / [adapters](index.md) / RecursaToolResult

# RecursaToolResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/adapters/recursaToolSupport.ts:25`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/adapters/recursaToolSupport.ts#L25)

**Usage**

```ts
type RecursaToolResult
```

Outcome of one tool call. A success carries the JSON result; a failure carries a stable code and a bounded message. `call` never rejects.

## Import

```ts
import type { RecursaToolResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type RecursaToolResult =
  | { ok: true; result: unknown }
  | { ok: false; error: { code: string; message: string } };
```

## See Also

[`AmrToolDeps`](AmrToolDeps.md) · [`AmrToolDescriptor`](AmrToolDescriptor.md) · [`AmrToolResult`](AmrToolResult.md) · [`AmrToolSet`](AmrToolSet.md) · [`ApiKeyAuthMiddleware`](ApiKeyAuthMiddleware.md) · [`ApiKeyAuthOptions`](ApiKeyAuthOptions.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/recursaToolSupport.ts#L25`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/adapters/recursaToolSupport.ts#L25)

<!-- END GENERATED -->
