[MemoryJS Reference](../../index.md) / [core](index.md) / RefIndexStats

# RefIndexStats

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/core/RefIndex.ts:33`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/RefIndex.ts#L33)

**Usage**

```ts
interface RefIndexStats
```

Statistics about the ref index.

## Import

```ts
import type { RefIndexStats } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RefIndexStats
```

## Public Members

<a id="member-totalrefs"></a>
- `totalRefs: number` — *Unverified: no doc comment*
<a id="member-orphanedrefs"></a>
- `orphanedRefs: number` — Refs whose entity no longer exists (requires caller to check)
<a id="member-lastrebuiltat"></a>
- `lastRebuiltAt: string` — *Unverified: no doc comment*

## See Also

[`RefEntry`](RefEntry.md) · [`RefIndex`](RefIndex.md) · [`BatchTransaction`](BatchTransaction.md) · [`canTransition`](canTransition.md) · [`createStorage`](createStorage.md) · [`createStorageFromPath`](createStorageFromPath.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/RefIndex.ts#L33`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/RefIndex.ts#L33)

<!-- END GENERATED -->
