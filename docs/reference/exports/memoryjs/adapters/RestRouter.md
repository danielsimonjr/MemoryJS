[MemoryJS Reference](../../index.md) / [adapters](index.md) / RestRouter

# RestRouter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/adapters/RestRouter.ts:198`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/adapters/RestRouter.ts#L198)

**Usage**

```ts
new RestRouter(ctx, options)
```

Dispatch table over typed routes.

## Import

```ts
import { RestRouter } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class RestRouter
new RestRouter(ctx: ManagerContext, options?: RestRouterOptions): RestRouter
```

## Public Members

<a id="member-static-withdefaults"></a>
- `static withDefaults(ctx: ManagerContext, options?: RestRouterOptions): RestRouter` — Build a default route table covering common entity operations. Mounts `GET /entities`, `GET /entities/:name`, `POST /entities`, `DELETE /entities/:name`, `GET /search?q=...`. Callers can extend with `router.get(...)` etc.  ## ⚠️ SECURITY WARNING — unauthenticated by default  Without `options.auth`, mounting these routes exposes an **unauthenticated read/WRITE HTTP surface**: anyone who can reach the listener can enumerate every entity (`GET /entities`), create entities (`POST /entities`), and delete them (`DELETE /entities/:name`). Only mount the default routes without auth on a loopback/trusted-network listener. For anything else, pass an {@link ApiKeyAuthMiddleware}:  ```typescript const auth = new ApiKeyAuthMiddleware({ store: apiKeyStore }); const router = RestRouter.withDefaults(ctx, { auth }); // Local-only dev listener — explicit opt-in required: const devRouter = RestRouter.withDefaults(ctx, { allowUnauthenticated: true }); ```  With auth configured, mutations additionally require the `entities:write` scope (default scope mapping).  ## Project scoping  A key with `projectIds` (see `APIKeyStore.issue`) sees only entities whose `projectId` is in that list. Entities without a `projectId` are hidden from such keys. List and search filter before pagination. A direct read or delete of an entity outside the list returns 404, the same response as a missing entity, so existence is not revealed. Creation must name an allowed `projectId` (403 otherwise). Because names are unique across projects, a scoped key that creates an existing name gets 409. A key without `projectIds`, and an unauthenticated router, keep full access.  **Security note.** The two 409 answers show that a hidden entity exists: a scoped `POST` of a name that another project holds, and a scoped `DELETE` of an entity with a relation to an entity the key cannot see. Names are unique across projects, so any answer other than 201 for a taken name reveals the name. Do not put secret data in entity names.
<a id="member-limits"></a>
- `readonly limits: Readonly<RestLimits>` — Input limits for the default routes.
<a id="member-get"></a>
- `get(pattern: string, handler: RestHandler): RestRouter` — Register a `GET` route.
<a id="member-post"></a>
- `post(pattern: string, handler: RestHandler): RestRouter` — Register a `POST` route.
<a id="member-put"></a>
- `put(pattern: string, handler: RestHandler): RestRouter` — Register a `PUT` route.
<a id="member-delete"></a>
- `delete(pattern: string, handler: RestHandler): RestRouter` — Register a `DELETE` route.
<a id="member-patch"></a>
- `patch(pattern: string, handler: RestHandler): RestRouter` — Register a `PATCH` route.
<a id="member-route"></a>
- `route(def: RouteDefinition): RestRouter` — Register a route with an explicit method.
<a id="member-list"></a>
- `list(): ReadonlyArray<Readonly<RouteDefinition>>` — Read-only list of registered routes (useful for OpenAPI generation).
<a id="member-dispatch"></a>
- `dispatch(req: RestRequest): Promise<RestResponse>` — Dispatch a request through the registered routes. Returns a 404 response when no route matches, a 500 (or the thrown error's `.status`) when the matched handler throws.  When an auth middleware is configured (see {@link RestRouterOptions}), authentication + scope checks run FIRST — before route matching — so unauthenticated probes cannot distinguish existing from missing routes, and `req.auth` is populated for the matched handler.
<a id="member-serve"></a>
- `serve(req: IncomingMessage, res: ServerResponse): Promise<void>` — Minimal Node `http` adapter. Converts an `IncomingMessage` / `ServerResponse` pair into a `RestRequest`, runs `dispatch`, and writes the response. Authenticates before reading a JSON body, limits it to `maxBodyBytes` (default 1 MiB) and `bodyTimeoutMs` (default 10 s), and returns 400 for malformed JSON, 408 for a slow body or 413 for an oversized body. Header-phase timeouts belong to the Node `http.Server` (`headersTimeout`, `requestTimeout`). Non-JSON content leaves `body` as `null`.

## Examples

**In[1]:=**
```ts
const router = new RestRouter(ctx);
router.get('/entities/:name', async (req, ctx) => {
  const entity = await ctx.entityManager.getEntity(req.params.name);
  return entity ? { status: 200, body: entity } : { status: 404, body: { error: 'not found' } };
});
// Wire into your framework:
fastify.all('/api/*', async (req, reply) => reply.code(...).send(await router.dispatch(...)));
```
*Not executed during generation.*

## See Also

[`RestHandler`](RestHandler.md) · [`RestMethod`](RestMethod.md) · [`RestRequest`](RestRequest.md) · [`RestResponse`](RestResponse.md) · [`RestRouterOptions`](RestRouterOptions.md) · [`RouteDefinition`](RouteDefinition.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/RestRouter.ts#L198`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/adapters/RestRouter.ts#L198)

<!-- END GENERATED -->
