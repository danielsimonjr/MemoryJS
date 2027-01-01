[MemoryJS Reference](../../index.md) / [agent](index.md) / DreamEngineConfig

# DreamEngineConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/DreamEngine.ts:65`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DreamEngine.ts#L65)

**Usage**

```ts
interface DreamEngineConfig
```

Full configuration for the DreamEngine.

## Import

```ts
import type { DreamEngineConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface DreamEngineConfig
```

## Public Members

<a id="member-phases"></a>
- `phases?: DreamPhaseConfig` — Per-phase enable/disable flags.  Defaults: all enabled.
<a id="member-intervalms"></a>
- `intervalMs?: number` — How often the engine wakes to run a dream cycle.
<a id="member-runonsessionend"></a>
- `runOnSessionEnd?: boolean` — Run a dream cycle automatically when endSession() is called.
<a id="member-maxdurationms"></a>
- `maxDurationMs?: number` — Hard limit on total cycle wall-clock time (ms). Individual phases are skipped once this threshold is reached.
<a id="member-callbacks"></a>
- `callbacks?: DreamEngineCallbacks` — Optional lifecycle callbacks.
<a id="member-minentropy"></a>
- `minEntropy?: number` — Minimum Shannon entropy required for an observation to survive Phase 3.
<a id="member-compressionthreshold"></a>
- `compressionThreshold?: number` — Similarity threshold for Phase 5 compression (0-1).
<a id="member-minpatternoccurrences"></a>
- `minPatternOccurrences?: number` — Minimum pattern occurrences before promotion in Phase 7.

## See Also

[`DreamCycleResult`](DreamCycleResult.md) · [`DreamEngine`](DreamEngine.md) · [`DreamEngineCallbacks`](DreamEngineCallbacks.md) · [`DreamPhaseConfig`](DreamPhaseConfig.md) · [`DreamPhaseResult`](DreamPhaseResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DreamEngine.ts#L65`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DreamEngine.ts#L65)

<!-- END GENERATED -->
