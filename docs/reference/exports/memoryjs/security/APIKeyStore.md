[MemoryJS Reference](../../index.md) / [security](index.md) / APIKeyStore

# APIKeyStore

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/security/APIKeyStore.ts:116`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/security/APIKeyStore.ts#L116)

**Usage**

```ts
new APIKeyStore(options)
```

In-memory API-key store with constant-time validation. Persisting the underlying records is the caller's responsibility — `serialize` / `load` round-trip the store as JSON. Persisting only the `KeyRecord[]` array is sufficient; the plaintext is never written.

## Import

```ts
import { APIKeyStore } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class APIKeyStore
new APIKeyStore(options?: APIKeyStoreOptions): APIKeyStore
```

## Public Members

<a id="member-issue"></a>
- `issue(options?: IssueOptions): IssueResult` — Issue a new key. The plaintext is returned exactly once.  **Default open:** a key issued without `options.projectIds` can access ALL projects through the default `RestRouter` routes. Pass `projectIds` to isolate tenants.  **Persistence requirement:** this store is in-memory. The new record exists only in this process until the caller persists `serialize()`. A crash between `issue()` and persistence loses the key (the issued plaintext will validate as `unknown` after a restart + `load()`). Wire {@link APIKeyStoreOptions.onMutate} for auto-persist.
<a id="member-validate"></a>
- `validate(plaintext: string, requiredScopes?: readonly string[]): KeyValidationResult` — Validate a plaintext key. When `requiredScopes` is provided, the key must include every scope listed; missing scopes return `valid: false, reason: 'wrong-scope'`.  **Timing-leak note:** the `reason` field is observable by network callers — `'revoked'`, `'expired'`, and `'wrong-scope'` distinguish between known-but-rejected keys and `'unknown'` reveals an unindexed plaintext. For high-assurance APIs, collapse the reason to a single "invalid" before serializing the result over the wire to avoid leaking key state to an attacker who already knows the plaintext.
<a id="member-revoke"></a>
- `revoke(keyId: string): boolean` — Mark a key revoked. Idempotent.  **Persistence requirement (security-critical):** revocation only takes effect in this process until the caller persists `serialize()`. A crash between `revoke()` and persistence RESURRECTS the key on the next `load()` — the pre-revocation record (no `revokedAt`) is what's on disk, so the supposedly-revoked plaintext validates again. Persist immediately after revoking, or wire {@link APIKeyStoreOptions.onMutate} for auto-persist.
<a id="member-list"></a>
- `list(): ReadonlyArray<Readonly<KeyRecord>>` — List records (revoked entries are included — caller can filter).
<a id="member-get"></a>
- `get(keyId: string): Readonly<KeyRecord> | undefined` — Get a single record by id.
<a id="member-serialize"></a>
- `serialize(): KeyRecord[]` — Snapshot the store as a plain array. Safe to persist — contains only hashes, no plaintext. Use `load()` to restore.
<a id="member-load"></a>
- `load(records: KeyRecord[]): void` — Rehydrate from a previously-serialized array.
<a id="member-unscopedkeycount"></a>
- `unscopedKeyCount(): number` — Number of non-revoked keys without `projectIds` (keys with access to ALL projects).
<a id="member-size"></a>
- `size(): number` — Total registered keys (including revoked).

## Examples

**In[1]:=**
```ts
const store = new APIKeyStore();
const { plaintext, record } = store.issue({
  ownerId: 'user-42',
  scopes: ['read:entities'],
  ttlSeconds: 86400,
});
// Show `plaintext` to the user once; later:
const v = store.validate(plaintext, ['read:entities']);
if (v.valid) console.log('hello', v.ownerId);
```
*Not executed during generation.*

## See Also

[`APIKeyStoreOptions`](APIKeyStoreOptions.md) · [`APIKeyValidationResult`](APIKeyValidationResult.md) · [`IssueOptions`](IssueOptions.md) · [`IssueResult`](IssueResult.md) · [`KeyRecord`](KeyRecord.md)

## Reference

- [Public API index](../../../API.md)
- [security category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/security/APIKeyStore.ts#L116`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/security/APIKeyStore.ts#L116)

<!-- END GENERATED -->
