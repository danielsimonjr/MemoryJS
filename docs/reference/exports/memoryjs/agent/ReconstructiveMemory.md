[MemoryJS Reference](../../index.md) / [agent](index.md) / ReconstructiveMemory

# ReconstructiveMemory

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/reconstruction/ReconstructiveMemory.ts:71`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/reconstruction/ReconstructiveMemory.ts#L71)

**Usage**

```ts
new ReconstructiveMemory(config?)
```

Public entry point for Cue-Tag-Content memory.

## Import

```ts
import { ReconstructiveMemory } from '@danielsimonjr/memoryjs';
```

## Details

- Ingests dialogue through the distiller, stores it in the graph, and answers queries through the reconstructor.

### TypeScript signatures

```ts
class ReconstructiveMemory
new ReconstructiveMemory(config?: ReconstructiveMemoryConfig): ReconstructiveMemory
```

## Public Members

<a id="member-ingest"></a>
- `ingest(turns: DialogueTurn[]): Promise<ConversationDistillationResult>` — Construction phase: distil raw dialogue into Cue–Tag–Content structure and merge it into the in-memory graph. When a live-store backing is configured, the episodic / semantic / topic layers are also persisted into the corresponding MemoryJS modules. Multiple `ingest` calls accumulate.
<a id="member-lastpersistresult"></a>
- `lastPersistResult: BridgePersistResult | undefined` — Summary of what the most recent `ingest` persisted to the live store.
<a id="member-reconstruct"></a>
- `reconstruct(query: string, options?: ReconstructionOptions): Promise<ReconstructionResult>` — Reconstruction phase: answer a query via active, multi-step traversal of the memory graph (Algorithm 1).
<a id="member-toolkit"></a>
- `toolkit: MemoryToolkit` — Direct access to the traversal toolkit for manual graph exploration.
<a id="member-memorygraph"></a>
- `memoryGraph: CueTagContentGraph` — The underlying associative graph (read/inspect cues, tags, contents).
<a id="member-stats"></a>
- `stats(): ReturnType<CueTagContentGraph['stats']>` — Graph size statistics.
<a id="member-tosnapshot"></a>
- `toSnapshot(): CTCGraphSnapshot` — Serialise the current graph (e.g. to persist alongside the knowledge base).
<a id="member-loadsnapshot"></a>
- `loadSnapshot(snapshot: CTCGraphSnapshot): void` — Replace the current graph with a restored snapshot.

## See Also

[`ReconstructiveMemoryConfig`](ReconstructiveMemoryConfig.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/reconstruction/ReconstructiveMemory.ts#L71`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/reconstruction/ReconstructiveMemory.ts#L71)

<!-- END GENERATED -->
