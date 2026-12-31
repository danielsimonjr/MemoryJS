[MemoryJS Reference](../../index.md) / [adapters](index.md) / AuthContext

# AuthContext

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/adapters/ApiKeyAuthMiddleware.ts:34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/ApiKeyAuthMiddleware.ts#L34)

**Usage**

```ts
interface AuthContext
```

Authenticated principal attached to the request as `req.auth`.

## Import

```ts
import type { AuthContext } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AuthContext
```

## Public Members

<a id="member-keyid"></a>
- `keyId: string` — *Unverified: no doc comment*
<a id="member-scopes"></a>
- `scopes: readonly string[]` — *Unverified: no doc comment*
<a id="member-ownerid"></a>
- `ownerId?: string` — *Unverified: no doc comment*
<a id="member-projectids"></a>
- `projectIds?: readonly string[]` — Projects the key may access. Absent means every project (legacy keys). The default `RestRouter` routes filter or reject by this list.

## See Also

[`ApiKeyAuthMiddleware`](ApiKeyAuthMiddleware.md) · [`ApiKeyAuthOptions`](ApiKeyAuthOptions.md) · [`AuthOutcome`](AuthOutcome.md) · [`DEFAULT_WRITE_SCOPE`](DEFAULT_WRITE_SCOPE.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/ApiKeyAuthMiddleware.ts#L34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/ApiKeyAuthMiddleware.ts#L34)

<!-- END GENERATED -->
