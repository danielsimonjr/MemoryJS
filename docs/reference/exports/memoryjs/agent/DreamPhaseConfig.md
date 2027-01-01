[MemoryJS Reference](../../index.md) / [agent](index.md) / DreamPhaseConfig

# DreamPhaseConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/DreamEngine.ts:33`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DreamEngine.ts#L33)

**Usage**

```ts
interface DreamPhaseConfig
```

Per-phase enable flags.  All phases default to enabled.

## Import

```ts
import type { DreamPhaseConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface DreamPhaseConfig
```

## Public Members

<a id="member-temporalanchoring"></a>
- `temporalAnchoring?: boolean` — Phase 1: Resolve relative date references to absolute ISO timestamps.
<a id="member-freshnesssweep"></a>
- `freshnessSweep?: boolean` — Phase 2: Flag stale entities, decay confidence, expire TTL'd records.
<a id="member-entropypruning"></a>
- `entropyPruning?: boolean` — Phase 3: Remove observations whose Shannon entropy is below the threshold.
<a id="member-consolidation"></a>
- `consolidation?: boolean` — Phase 4: Merge working-memory items into long-term storage.
<a id="member-compression"></a>
- `compression?: boolean` — Phase 5: Deduplicate near-identical entities above the similarity threshold.
<a id="member-entityenrichment"></a>
- `entityEnrichment?: boolean` — Phase 6: Auto-generate summary observations for entity enrichment.
<a id="member-patternpromotion"></a>
- `patternPromotion?: boolean` — Phase 7: Detect recurring observation themes and promote to semantic memory.
<a id="member-graphhygiene"></a>
- `graphHygiene?: boolean` — Phase 8: Orphan detection and dangling-relation cleanup.

## See Also

[`DreamCycleResult`](DreamCycleResult.md) · [`DreamEngine`](DreamEngine.md) · [`DreamEngineCallbacks`](DreamEngineCallbacks.md) · [`DreamEngineConfig`](DreamEngineConfig.md) · [`DreamPhaseResult`](DreamPhaseResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DreamEngine.ts#L33`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DreamEngine.ts#L33)

<!-- END GENERATED -->
