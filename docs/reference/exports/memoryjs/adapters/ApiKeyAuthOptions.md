[MemoryJS Reference](../../index.md) / [adapters](index.md) / ApiKeyAuthOptions

# ApiKeyAuthOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/adapters/ApiKeyAuthMiddleware.ts:55`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/adapters/ApiKeyAuthMiddleware.ts#L55)

**Usage**

```ts
interface ApiKeyAuthOptions
```

Constructor options for {@link ApiKeyAuthMiddleware}.

## Import

```ts
import type { ApiKeyAuthOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ApiKeyAuthOptions
```

## Public Members

<a id="member-store"></a>
- `store: APIKeyStore` — The key store to validate against.
<a id="member-requiredscopes"></a>
- `requiredScopes?: (method: RestMethod, path: string) => readonly string[]` — Map a request to the scopes it requires. Return `[]` for "any valid key". Default: `GET` requires no scopes (or `['entities:read']` for a key with `projectIds`); `POST` / `PUT` / `PATCH` / `DELETE` require `['entities:write']`. A custom mapping replaces both defaults.
<a id="member-onreject"></a>
- `onReject?: (info: { reason: NonNullable<KeyValidationResult["reason"]> | "missing"; method: RestMethod; path: string; }) => void` — Server-side observer for rejections (logging/metrics). Receives the store's detailed reason, which is deliberately kept OFF the wire.

## See Also

[`ApiKeyAuthMiddleware`](ApiKeyAuthMiddleware.md) · [`AuthContext`](AuthContext.md) · [`AuthOutcome`](AuthOutcome.md) · [`DEFAULT_WRITE_SCOPE`](DEFAULT_WRITE_SCOPE.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/ApiKeyAuthMiddleware.ts#L55`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/adapters/ApiKeyAuthMiddleware.ts#L55)

<!-- END GENERATED -->
