[MemoryJS Reference](../../index.md) / [utils](index.md) / MemoryAlert

# MemoryAlert

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/MemoryMonitor.ts:58`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/MemoryMonitor.ts#L58)

**Usage**

```ts
interface MemoryAlert
```

Memory alert.

## Import

```ts
import type { MemoryAlert } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface MemoryAlert
```

## Public Members

<a id="member-level"></a>
- `level: "critical" | "warning"` — Alert level
<a id="member-component"></a>
- `component: string` — Component that triggered the alert
<a id="member-currentbytes"></a>
- `currentBytes: number` — Current usage
<a id="member-threshold"></a>
- `threshold: number` — Threshold exceeded
<a id="member-message"></a>
- `message: string` — Message

## See Also

[`ComponentMemoryUsage`](ComponentMemoryUsage.md) · [`globalMemoryMonitor`](globalMemoryMonitor.md) · [`MemoryChangeCallback`](MemoryChangeCallback.md) · [`MemoryMonitor`](MemoryMonitor.md) · [`MemoryThresholds`](MemoryThresholds.md) · [`MemoryUsageStats`](MemoryUsageStats.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/MemoryMonitor.ts#L58`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/MemoryMonitor.ts#L58)

<!-- END GENERATED -->
