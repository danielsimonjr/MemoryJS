[MemoryJS Reference](../../index.md) / [security](index.md) / IssueResult

# IssueResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/security/APIKeyStore.ts:77`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/security/APIKeyStore.ts#L77)

**Usage**

```ts
interface IssueResult
```

Result of {@link APIKeyStore.issue}.

## Import

```ts
import type { IssueResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface IssueResult
```

## Public Members

<a id="member-plaintext"></a>
- `plaintext: string` — Plaintext key — show to the caller once, then discard.
<a id="member-record"></a>
- `record: Readonly<KeyRecord>` — Stored record (without the plaintext).

## See Also

[`APIKeyStore`](APIKeyStore.md) · [`APIKeyStoreOptions`](APIKeyStoreOptions.md) · [`APIKeyValidationResult`](APIKeyValidationResult.md) · [`IssueOptions`](IssueOptions.md) · [`KeyRecord`](KeyRecord.md)

## Reference

- [Public API index](../../../API.md)
- [security category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/security/APIKeyStore.ts#L77`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/security/APIKeyStore.ts#L77)

<!-- END GENERATED -->
