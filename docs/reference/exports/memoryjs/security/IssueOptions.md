[MemoryJS Reference](../../index.md) / [security](index.md) / IssueOptions

# IssueOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/security/APIKeyStore.ts:61`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/security/APIKeyStore.ts#L61)

**Usage**

```ts
interface IssueOptions
```

Options for APIKeyStore.issue.

## Import

```ts
import type { IssueOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface IssueOptions
```

## Public Members

<a id="member-ownerid"></a>
- `ownerId?: string` — *Unverified: no doc comment*
<a id="member-scopes"></a>
- `scopes?: readonly string[]` — *Unverified: no doc comment*
<a id="member-projectids"></a>
- `projectIds?: readonly string[]` — Allowed projects. **Omit it and the key can access ALL projects.** Pass `[]` for a key with no project data access.
<a id="member-ttlseconds"></a>
- `ttlSeconds?: number` — TTL in seconds; mutually exclusive with `expiresAt`.
<a id="member-expiresat"></a>
- `expiresAt?: string` — Explicit expiry ISO 8601 string.
<a id="member-metadata"></a>
- `metadata?: Record<string, unknown>` — *Unverified: no doc comment*

## See Also

[`APIKeyStore`](APIKeyStore.md) · [`APIKeyStoreOptions`](APIKeyStoreOptions.md) · [`APIKeyValidationResult`](APIKeyValidationResult.md) · [`IssueResult`](IssueResult.md) · [`KeyRecord`](KeyRecord.md)

## Reference

- [Public API index](../../../API.md)
- [security category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/security/APIKeyStore.ts#L61`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/security/APIKeyStore.ts#L61)

<!-- END GENERATED -->
