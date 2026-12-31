[MemoryJS Reference](../../index.md) / [adapters](index.md) / ApiKeyAuthMiddleware

# ApiKeyAuthMiddleware

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/adapters/ApiKeyAuthMiddleware.ts:88`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/adapters/ApiKeyAuthMiddleware.ts#L88)

**Usage**

```ts
new ApiKeyAuthMiddleware(options)
```

Validates inbound API keys and enforces per-route scopes.

## Import

```ts
import { ApiKeyAuthMiddleware } from '@danielsimonjr/memoryjs';
```

## Details

- Framework-agnostic: operates purely on the `RestRequest` / `RestResponse` envelopes, so it composes with `RestRouter` (via the `auth` option) or with any adapter that builds those shapes.

## TypeScript Signatures

```ts
class ApiKeyAuthMiddleware
new ApiKeyAuthMiddleware(options: ApiKeyAuthOptions): ApiKeyAuthMiddleware
```

## Public Members

<a id="member-unscopedkeycount"></a>
- `unscopedKeyCount(): number` — Number of non-revoked keys in the store without `projectIds` (access to ALL projects).
<a id="member-extractkey"></a>
- `extractKey(req: RestRequest): string | null` — Extract the API key from the request headers. Prefers `Authorization: Bearer <key>`; falls back to `X-Api-Key`. Header names match in any letter case; a non-string value counts as absent.
<a id="member-authenticate"></a>
- `authenticate(req: RestRequest): AuthOutcome` — Authenticate a request: extract + validate the key, then enforce the route's required scopes. On success returns the {@link AuthContext} to attach; on failure returns the 401/403 `RestResponse` to send.
<a id="member-checkscopes"></a>
- `checkScopes(auth: AuthContext, method: RestMethod, path: string): RestResponse | null` — Scope-check helper: verify `auth` covers the scopes the route requires (e.g. `entities:write` for mutations). Returns the 403 response to send on denial, or `null` when access is allowed. Public so custom handlers can enforce additional scopes themselves.

## See Also

[`ApiKeyAuthOptions`](ApiKeyAuthOptions.md) · [`AuthContext`](AuthContext.md) · [`AuthOutcome`](AuthOutcome.md) · [`DEFAULT_WRITE_SCOPE`](DEFAULT_WRITE_SCOPE.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/ApiKeyAuthMiddleware.ts#L88`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/adapters/ApiKeyAuthMiddleware.ts#L88)

<!-- END GENERATED -->
