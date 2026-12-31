[MemoryJS Reference](../../index.md) / [security](index.md) / APIKeyValidationResult

# APIKeyValidationResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/security/APIKeyStore.ts:23`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/security/APIKeyStore.ts#L23)

**Usage**

```ts
interface APIKeyValidationResult
```

Result of a `validate()` call.

## Import

```ts
import type { APIKeyValidationResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface APIKeyValidationResult
```

## Public Members

<a id="member-valid"></a>
- `valid: boolean` — *Unverified: no doc comment*
<a id="member-keyid"></a>
- `keyId?: string` — Set when `valid: true` — the matched record's metadata.
<a id="member-scopes"></a>
- `scopes?: readonly string[]` — *Unverified: no doc comment*
<a id="member-ownerid"></a>
- `ownerId?: string` — *Unverified: no doc comment*
<a id="member-projectids"></a>
- `projectIds?: readonly string[]` — Allowed projects; absent means every project (legacy full access).
<a id="member-reason"></a>
- `reason?: "unknown" | "expired" | "revoked" | "wrong-scope"` — *Unverified: no doc comment*

## See Also

[`APIKeyStore`](APIKeyStore.md) · [`APIKeyStoreOptions`](APIKeyStoreOptions.md) · [`IssueOptions`](IssueOptions.md) · [`IssueResult`](IssueResult.md) · [`KeyRecord`](KeyRecord.md)

## Reference

- [Public API index](../../../API.md)
- [security category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/security/APIKeyStore.ts#L23`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/security/APIKeyStore.ts#L23)

<!-- END GENERATED -->
