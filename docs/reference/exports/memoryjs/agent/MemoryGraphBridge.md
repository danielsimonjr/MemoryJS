[MemoryJS Reference](../../index.md) / [agent](index.md) / MemoryGraphBridge

# MemoryGraphBridge

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/reconstruction/MemoryGraphBridge.ts:74`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/reconstruction/MemoryGraphBridge.ts#L74)

**Usage**

```ts
new MemoryGraphBridge(backing)
```

Writes Cue-Tag-Content nodes into the MemoryJS episodic, semantic and topic memory, so reconstructed memory persists.

## Import

```ts
import { MemoryGraphBridge } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class MemoryGraphBridge
new MemoryGraphBridge(backing: ReconstructiveBacking): MemoryGraphBridge
```

## Public Members

<a id="member-session"></a>
- `session: string` — The session id episodes are written under (use with `getTimeline`).
<a id="member-persist"></a>
- `persist(result: ConversationDistillationResult, graph: CueTagContentGraph): Promise<BridgePersistResult>` — Persist a distillation result into the live store and annotate the in-memory graph's content nodes with their backing entity names.

## See Also

[`BridgePersistResult`](BridgePersistResult.md) · [`ReconstructiveBacking`](ReconstructiveBacking.md) · [`TOPIC_SUMMARIZES`](TOPIC_SUMMARIZES.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/reconstruction/MemoryGraphBridge.ts#L74`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/reconstruction/MemoryGraphBridge.ts#L74)

<!-- END GENERATED -->
