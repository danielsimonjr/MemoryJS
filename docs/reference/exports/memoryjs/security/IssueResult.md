[MemoryJS Reference](../../index.md) / [security](index.md) / IssueResult

# IssueResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/security/APIKeyStore.ts:77`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/security/APIKeyStore.ts#L77)

**Usage**

```ts
interface IssueResult
```

Result of APIKeyStore.issue.

## Import

```ts
import type { IssueResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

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
- Source [`src/security/APIKeyStore.ts#L77`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/security/APIKeyStore.ts#L77)

<!-- END GENERATED -->
