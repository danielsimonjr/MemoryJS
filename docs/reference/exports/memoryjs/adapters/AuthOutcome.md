[MemoryJS Reference](../../index.md) / [adapters](index.md) / AuthOutcome

# AuthOutcome

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/adapters/ApiKeyAuthMiddleware.ts:77`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/ApiKeyAuthMiddleware.ts#L77)

**Usage**

```ts
type AuthOutcome
```

Result of an `authenticate` call.

## Import

```ts
import type { AuthOutcome } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type AuthOutcome =
  | { ok: true; auth: AuthContext }
  | { ok: false; response: RestResponse };
```

## See Also

[`ApiKeyAuthMiddleware`](ApiKeyAuthMiddleware.md) · [`ApiKeyAuthOptions`](ApiKeyAuthOptions.md) · [`AuthContext`](AuthContext.md) · [`DEFAULT_WRITE_SCOPE`](DEFAULT_WRITE_SCOPE.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/ApiKeyAuthMiddleware.ts#L77`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/ApiKeyAuthMiddleware.ts#L77)

<!-- END GENERATED -->
