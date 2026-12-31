[MemoryJS Reference](../../index.md) / [adapters](index.md) / RestHandler

# RestHandler

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/adapters/RestRouter.ts:100`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/adapters/RestRouter.ts#L100)

**Usage**

```ts
type RestHandler
```

Handler signature. Async; thrown errors become a 500 unless they carry an integer HTTP error `status` from 400–599. The response body carries a fixed message for the status; thrown error messages never reach clients.

## Import

```ts
import type { RestHandler } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type RestHandler = (
  req: RestRequest,
  ctx: ManagerContext,
) => Promise<RestResponse> | RestResponse;
```

## See Also

[`RestMethod`](RestMethod.md) · [`RestRequest`](RestRequest.md) · [`RestResponse`](RestResponse.md) · [`RestRouter`](RestRouter.md) · [`RestRouterOptions`](RestRouterOptions.md) · [`RouteDefinition`](RouteDefinition.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/RestRouter.ts#L100`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/adapters/RestRouter.ts#L100)

<!-- END GENERATED -->
