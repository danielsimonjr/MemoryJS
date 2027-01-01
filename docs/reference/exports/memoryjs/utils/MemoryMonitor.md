[MemoryJS Reference](../../index.md) / [utils](index.md) / MemoryMonitor

# MemoryMonitor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/MemoryMonitor.ts:103`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/MemoryMonitor.ts#L103)

**Usage**

```ts
new MemoryMonitor(thresholds?)
```

Memory Monitor for tracking usage across components.

## Import

```ts
import { MemoryMonitor } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class MemoryMonitor
new MemoryMonitor(thresholds?: Partial<MemoryThresholds>): MemoryMonitor
```

## Public Members

<a id="member-registercomponent"></a>
- `registerComponent(name: string, estimator: () => number, itemCounter?: () => number): void` — Register a component for memory tracking.
<a id="member-unregistercomponent"></a>
- `unregisterComponent(name: string): void` — Unregister a component.
<a id="member-getusage"></a>
- `getUsage(): MemoryUsageStats` — Get current memory usage statistics.
<a id="member-getcomponentusage"></a>
- `getComponentUsage(name: string): ComponentMemoryUsage | undefined` — Get memory usage for a specific component.
<a id="member-checkthresholds"></a>
- `checkThresholds(): MemoryAlert[]` — Check memory thresholds and return alerts.
<a id="member-setthresholds"></a>
- `setThresholds(thresholds: Partial<MemoryThresholds>): void` — Set memory thresholds.
<a id="member-getthresholds"></a>
- `getThresholds(): MemoryThresholds` — Get current thresholds.
<a id="member-addlistener"></a>
- `addListener(callback: MemoryChangeCallback): void` — Add a listener for memory changes.
<a id="member-removelistener"></a>
- `removeListener(callback: MemoryChangeCallback): void` — Remove a listener.
<a id="member-getsummary"></a>
- `getSummary(): string` — Get a human-readable summary of memory usage.
<a id="member-getlastusage"></a>
- `getLastUsage(): MemoryUsageStats | null` — Get the last recorded usage without triggering a new measurement.
<a id="member-formatbytes"></a>
- `formatBytes(bytes: number): string` — Format bytes as human-readable string.
<a id="member-parsebytes"></a>
- `parseBytes(formatted: string): number` — Parse a formatted byte string back to number.
<a id="member-clear"></a>
- `clear(): void` — Clear all registered components.

## Examples

**In[1]:=**
```ts
const monitor = new MemoryMonitor();

// Register components
monitor.registerComponent('entities', () => entities.length * 500);
monitor.registerComponent('vectors', () => vectors.size * dimension * 4);

// Get usage stats
const stats = monitor.getUsage();
console.log(`Total memory: ${stats.totalFormatted}`);

// Check for alerts
const alerts = monitor.checkThresholds();
```
*Not executed during generation.*

## See Also

[`ComponentMemoryUsage`](ComponentMemoryUsage.md) · [`globalMemoryMonitor`](globalMemoryMonitor.md) · [`MemoryAlert`](MemoryAlert.md) · [`MemoryChangeCallback`](MemoryChangeCallback.md) · [`MemoryThresholds`](MemoryThresholds.md) · [`MemoryUsageStats`](MemoryUsageStats.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/MemoryMonitor.ts#L103`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/MemoryMonitor.ts#L103)

<!-- END GENERATED -->
