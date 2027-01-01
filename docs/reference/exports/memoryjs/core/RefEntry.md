[MemoryJS Reference](../../index.md) / [core](index.md) / RefEntry

# RefEntry

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/core/RefIndex.ts:19`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/RefIndex.ts#L19)

**Usage**

```ts
interface RefEntry
```

A single registered alias entry.

## Import

```ts
import type { RefEntry } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RefEntry
```

## Public Members

<a id="member-ref"></a>
- `ref: string` — The stable alias (e.g. "tool_output_step5")
<a id="member-entityname"></a>
- `entityName: string` — The entity name this alias resolves to
<a id="member-createdat"></a>
- `createdAt: string` — ISO 8601 creation timestamp
<a id="member-description"></a>
- `description?: string` — Optional description

## See Also

[`RefIndex`](RefIndex.md) · [`RefIndexStats`](RefIndexStats.md) · [`BatchTransaction`](BatchTransaction.md) · [`canTransition`](canTransition.md) · [`createStorage`](createStorage.md) · [`createStorageFromPath`](createStorageFromPath.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/RefIndex.ts#L19`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/RefIndex.ts#L19)

<!-- END GENERATED -->
