[MemoryJS Reference](../../index.md) / [adapters](index.md) / RouteDefinition

# RouteDefinition

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/adapters/RestRouter.ts:111`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/adapters/RestRouter.ts#L111)

**Usage**

```ts
interface RouteDefinition
```

Pattern-based route definition. The pattern uses `:name` segments (Express-style) which become `params[name]` on the dispatched request. No regex support — keep the pattern simple so any HTTP framework can adapt to it without surprises.

## Import

```ts
import type { RouteDefinition } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface RouteDefinition
```

## Public Members

<a id="member-method"></a>
- `method: RestMethod` — *Unverified: no doc comment*
<a id="member-pattern"></a>
- `pattern: string` — *Unverified: no doc comment*
<a id="member-handler"></a>
- `handler: RestHandler` — *Unverified: no doc comment*

## See Also

[`RestHandler`](RestHandler.md) · [`RestMethod`](RestMethod.md) · [`RestRequest`](RestRequest.md) · [`RestResponse`](RestResponse.md) · [`RestRouter`](RestRouter.md) · [`RestRouterOptions`](RestRouterOptions.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/RestRouter.ts#L111`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/adapters/RestRouter.ts#L111)

<!-- END GENERATED -->
