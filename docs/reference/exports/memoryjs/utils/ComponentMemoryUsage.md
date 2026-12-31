[MemoryJS Reference](../../index.md) / [utils](index.md) / ComponentMemoryUsage

# ComponentMemoryUsage

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/MemoryMonitor.ts:13`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/MemoryMonitor.ts#L13)

**Usage**

```ts
interface ComponentMemoryUsage
```

Memory usage for a single component.

## Import

```ts
import type { ComponentMemoryUsage } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ComponentMemoryUsage
```

## Public Members

<a id="member-name"></a>
- `name: string` — Component name
<a id="member-bytes"></a>
- `bytes: number` — Estimated memory usage in bytes
<a id="member-itemcount"></a>
- `itemCount?: number` — Item count (if applicable)
<a id="member-bytesperitem"></a>
- `bytesPerItem?: number` — Average bytes per item

## See Also

[`globalMemoryMonitor`](globalMemoryMonitor.md) · [`MemoryAlert`](MemoryAlert.md) · [`MemoryChangeCallback`](MemoryChangeCallback.md) · [`MemoryMonitor`](MemoryMonitor.md) · [`MemoryThresholds`](MemoryThresholds.md) · [`MemoryUsageStats`](MemoryUsageStats.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/MemoryMonitor.ts#L13`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/MemoryMonitor.ts#L13)

<!-- END GENERATED -->
