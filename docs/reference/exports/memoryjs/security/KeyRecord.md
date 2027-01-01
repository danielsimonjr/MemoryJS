[MemoryJS Reference](../../index.md) / [security](index.md) / KeyRecord

# KeyRecord

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/security/APIKeyStore.ts:35`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/security/APIKeyStore.ts#L35)

**Usage**

```ts
interface KeyRecord
```

Internal representation of a stored key.

## Import

```ts
import type { KeyRecord } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface KeyRecord
```

## Public Members

<a id="member-keyid"></a>
- `keyId: string` — Stable identifier (not the plaintext key).
<a id="member-hash"></a>
- `hash: string` — SHA-256 hex of the plaintext, used for constant-time comparison.
<a id="member-ownerid"></a>
- `ownerId?: string` — Subject/owner attribute for downstream policies.
<a id="member-scopes"></a>
- `scopes: readonly string[]` — Permission/scope set, e.g. `['read:entities', 'write:relations']`.
<a id="member-projectids"></a>
- `projectIds?: readonly string[]` — Projects the key may access. **When absent, the key can access ALL projects** (the behavior of keys issued before project scoping). An empty array grants access to no project data.
<a id="member-issuedat"></a>
- `issuedAt: string` — ISO 8601 issuance timestamp.
<a id="member-expiresat"></a>
- `expiresAt?: string` — ISO 8601 expiry — when omitted, the key never expires.
<a id="member-revokedat"></a>
- `revokedAt?: string` — Set once revoked. Revoked keys remain in the store for audit.
<a id="member-metadata"></a>
- `metadata?: Record<string, unknown>` — Free-form metadata.

## See Also

[`APIKeyStore`](APIKeyStore.md) · [`APIKeyStoreOptions`](APIKeyStoreOptions.md) · [`APIKeyValidationResult`](APIKeyValidationResult.md) · [`IssueOptions`](IssueOptions.md) · [`IssueResult`](IssueResult.md)

## Reference

- [Public API index](../../../API.md)
- [security category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/security/APIKeyStore.ts#L35`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/security/APIKeyStore.ts#L35)

<!-- END GENERATED -->
