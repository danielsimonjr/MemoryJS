[MemoryJS Reference](../../index.md) / [adapters](index.md) / RestRequest

# RestRequest

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/adapters/RestRouter.ts:36`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/adapters/RestRouter.ts#L36)

**Usage**

```ts
interface RestRequest
```

Framework-agnostic request envelope.

## Import

```ts
import type { RestRequest } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface RestRequest
```

## Public Members

<a id="member-method"></a>
- `method: RestMethod` — *Unverified: no doc comment*
<a id="member-path"></a>
- `path: string` — Request path, without a query string. The router replaces it with its canonical form before authentication (see {@link canonicalPath}), so the scope mapping, `onReject`, the route matcher and the handler all see the same value.
<a id="member-params"></a>
- `params: Record<string, string>` — Path parameters extracted by the router (e.g. `{ name: 'alice' }`). The router is the only writer: a handler gets exactly the parameters of its route, in an object without a prototype. A value that the caller sets for a route parameter name must equal the path value, else the request gets 400. Any other caller key is dropped.
<a id="member-query"></a>
- `query: Record<string, string>` — Parsed query string. Multi-valued params come through as comma-joined strings: `serve` joins a repeated key, and `dispatch` joins a string array. A value of another type gets 400, and so does a reserved key (`__proto__`, `constructor`, `prototype`). The handler gets a copy that holds own string values and has no prototype.
<a id="member-body"></a>
- `body: unknown` — Parsed JSON body, or null when the request had none. A reserved key at any depth, or a nesting deeper than 64 levels, gets 400. The body is never merged into `params` or `query`. `dispatch` gives the handler a JSON copy of the body that it size-checked and scanned, so a getter, a `Date` or an `undefined` field of the caller's object reaches the handler as plain JSON.
<a id="member-headers"></a>
- `headers: Record<string, string>` — Incoming headers. `dispatch` accepts any letter case and gives handlers lowercase keys. A repeated value (an array) is joined with `, `, except for `authorization` and `x-api-key`: a repeated or non-string credential header gets 400, because the router cannot tell which copy a proxy wrote.
<a id="member-auth"></a>
- `auth?: AuthContext` — Authenticated principal, attached by the router when an {@link ApiKeyAuthMiddleware} is configured (Sec9). Absent on unauthenticated routers. The router is the only writer: `dispatch` and `serve` drop a value that the caller puts here.
<a id="member-clientaddress"></a>
- `clientAddress?: string` — Network address of the client. `serve()` fills it from the socket. The router uses it only to key rate-limit buckets; it is never trusted for authorization. Without it, the pre-authentication budget does not apply. Behind a reverse proxy, set it from a header that only the proxy can write. IPv6 addresses share a bucket per /64.

## See Also

[`RestHandler`](RestHandler.md) · [`RestMethod`](RestMethod.md) · [`RestResponse`](RestResponse.md) · [`RestRouter`](RestRouter.md) · [`RestRouterOptions`](RestRouterOptions.md) · [`RouteDefinition`](RouteDefinition.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/RestRouter.ts#L36`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/adapters/RestRouter.ts#L36)

<!-- END GENERATED -->
