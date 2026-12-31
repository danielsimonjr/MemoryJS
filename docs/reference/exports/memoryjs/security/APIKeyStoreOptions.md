[MemoryJS Reference](../../index.md) / [security](index.md) / APIKeyStoreOptions

# APIKeyStoreOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/security/APIKeyStore.ts:85`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/security/APIKeyStore.ts#L85)

**Usage**

```ts
interface APIKeyStoreOptions
```

Constructor options for {@link APIKeyStore}.

## Import

```ts
import type { APIKeyStoreOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface APIKeyStoreOptions
```

## Public Members

<a id="member-onmutate"></a>
- `onMutate?: (kind: "issue" | "revoke" | "load") => void` — Called synchronously after every state mutation (`issue`, `revoke`, `load`) with the mutation kind. Enables auto-persist wiring — e.g. `onMutate: () => fs.writeFileSync(path, JSON.stringify(store.serialize()))` — so the durability requirement documented on {@link APIKeyStore.issue} / {@link APIKeyStore.revoke} is met without every call site remembering to persist.

## See Also

[`APIKeyStore`](APIKeyStore.md) · [`APIKeyValidationResult`](APIKeyValidationResult.md) · [`IssueOptions`](IssueOptions.md) · [`IssueResult`](IssueResult.md) · [`KeyRecord`](KeyRecord.md)

## Reference

- [Public API index](../../../API.md)
- [security category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/security/APIKeyStore.ts#L85`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/security/APIKeyStore.ts#L85)

<!-- END GENERATED -->
