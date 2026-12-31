[MemoryJS Reference](../../index.md) / [search](index.md) / ViewSnapshot

# ViewSnapshot

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/MaterializedViews.ts:64`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/MaterializedViews.ts#L64)

**Usage**

```ts
interface ViewSnapshot
```

Snapshot returned by `query()`.

## Import

```ts
import type { ViewSnapshot } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ViewSnapshot
```

## Public Members

<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-members"></a>
- `members: string[]` — *Unverified: no doc comment*
<a id="member-computedat"></a>
- `computedAt: number` — *Unverified: no doc comment*
<a id="member-refreshed"></a>
- `refreshed: boolean` — Whether `query()` had to recompute on this call (after invalidation).

## See Also

[`MaterializedViewsManager`](MaterializedViewsManager.md) · [`ViewDefinition`](ViewDefinition.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/MaterializedViews.ts#L64`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/MaterializedViews.ts#L64)

<!-- END GENERATED -->
