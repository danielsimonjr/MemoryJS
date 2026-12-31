[MemoryJS Reference](../../index.md) / [adapters](index.md) / RestRouterOptions

# RestRouterOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/adapters/RestRouter.ts:118`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/adapters/RestRouter.ts#L118)

**Usage**

```ts
interface RestRouterOptions
```

Optional router configuration.

## Import

```ts
import type { RestRouterOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface RestRouterOptions
```

## Public Members

<a id="member-auth"></a>
- `auth?: ApiKeyAuthMiddleware` — Sec9: authentication middleware. When set, EVERY dispatched request is authenticated (401 on missing/invalid key, 403 on insufficient scope) before route matching, and the validated `{ keyId, scopes }` is attached as `req.auth` for handlers. When omitted the router is UNAUTHENTICATED — see the {@link RestRouter.withDefaults} warning.
<a id="member-maxbodybytes"></a>
- `maxBodyBytes?: number` — Maximum JSON request body size in bytes for serve(). Default: 1 MiB.
<a id="member-allowunauthenticated"></a>
- `allowUnauthenticated?: boolean` — Explicit opt-in to mount {@link RestRouter.withDefaults} routes without authentication. Ignored when `auth` is set. Required when `auth` is omitted — otherwise `withDefaults` throws.
<a id="member-bodytimeoutms"></a>
- `bodyTimeoutMs?: number` — Time limit in milliseconds for reading a request body in `serve()`. A slower body gets 408. Default: 10 000.
<a id="member-preauthlimiter"></a>
- `preAuthLimiter?: RateLimiter` — Budget for requests that FAIL authentication, keyed by {@link RestRequest.clientAddress}. When the budget of an address is empty, a request with an invalid key gets 429; a valid key still passes, so a flood from a shared address cannot lock out valid keys. Only failed attempts consume tokens, and no request body is read for them. Default when `auth` is set: 60 failures, refilled at 1 per second, at most 10 000 addresses.
<a id="member-ratelimiter"></a>
- `rateLimiter?: RateLimiter` — Optional limiter for accepted requests, keyed by API key id (or by client address on an unauthenticated router). No default.
<a id="member-limits"></a>
- `limits?: Partial<RestLimits>` — Input limits for the default routes.

## See Also

[`RestHandler`](RestHandler.md) · [`RestMethod`](RestMethod.md) · [`RestRequest`](RestRequest.md) · [`RestResponse`](RestResponse.md) · [`RestRouter`](RestRouter.md) · [`RouteDefinition`](RouteDefinition.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/RestRouter.ts#L118`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/adapters/RestRouter.ts#L118)

<!-- END GENERATED -->
