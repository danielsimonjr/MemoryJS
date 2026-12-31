[MemoryJS Reference](../../index.md) / [agent](index.md) / DreamPhaseResult

# DreamPhaseResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/DreamEngine.ts:108`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/DreamEngine.ts#L108)

**Usage**

```ts
interface DreamPhaseResult
```

Result from a single maintenance phase.

## Import

```ts
import type { DreamPhaseResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface DreamPhaseResult
```

## Public Members

<a id="member-name"></a>
- `name: string` — Phase name.
<a id="member-ran"></a>
- `ran: boolean` — Whether the phase was enabled and ran.
<a id="member-durationms"></a>
- `durationMs: number` — Milliseconds the phase consumed.
<a id="member-metrics"></a>
- `metrics: Record<string, number>` — Phase-specific counts/metrics.
<a id="member-errors"></a>
- `errors: string[]` — Non-fatal errors caught inside the phase.

## See Also

[`DreamCycleResult`](DreamCycleResult.md) · [`DreamEngine`](DreamEngine.md) · [`DreamEngineCallbacks`](DreamEngineCallbacks.md) · [`DreamEngineConfig`](DreamEngineConfig.md) · [`DreamPhaseConfig`](DreamPhaseConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DreamEngine.ts#L108`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/DreamEngine.ts#L108)

<!-- END GENERATED -->
