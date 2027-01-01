[MemoryJS Reference](../../index.md) / [utils](index.md) / MemoryUsageStats

# MemoryUsageStats

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/MemoryMonitor.ts:27`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/MemoryMonitor.ts#L27)

**Usage**

```ts
interface MemoryUsageStats
```

Aggregate memory usage statistics.

## Import

```ts
import type { MemoryUsageStats } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface MemoryUsageStats
```

## Public Members

<a id="member-totalbytes"></a>
- `totalBytes: number` — Total memory usage in bytes
<a id="member-totalformatted"></a>
- `totalFormatted: string` — Formatted total memory
<a id="member-components"></a>
- `components: ComponentMemoryUsage[]` — Per-component breakdown
<a id="member-timestamp"></a>
- `timestamp: Date` — Timestamp of measurement
<a id="member-heapstats"></a>
- `heapStats?: { heapUsed: number; heapTotal: number; external: number; rss: number; }` — Node.js heap stats (if available)

## See Also

[`ComponentMemoryUsage`](ComponentMemoryUsage.md) · [`globalMemoryMonitor`](globalMemoryMonitor.md) · [`MemoryAlert`](MemoryAlert.md) · [`MemoryChangeCallback`](MemoryChangeCallback.md) · [`MemoryMonitor`](MemoryMonitor.md) · [`MemoryThresholds`](MemoryThresholds.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/MemoryMonitor.ts#L27`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/MemoryMonitor.ts#L27)

<!-- END GENERATED -->
