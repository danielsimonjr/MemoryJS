[MemoryJS Reference](../../index.md) / [core](index.md) / TransitionLedger

# TransitionLedger

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/TransitionLedger.ts:96`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/TransitionLedger.ts#L96)

**Usage**

```ts
new TransitionLedger(storagePath)
```

Append-only audit trail for knowledge graph state changes.

## Import

```ts
import { TransitionLedger } from '@danielsimonjr/memoryjs';
```

## Details

- Stores transition events in JSONL format for durability and maintains an in-memory copy for fast querying. Supports filtering, regression detection, and compaction.

## TypeScript Signatures

```ts
class TransitionLedger
new TransitionLedger(storagePath: string): TransitionLedger
```

## Public Members

<a id="member-append"></a>
- `append(event: Omit<TransitionEvent, "id" | "timestamp">): Promise<TransitionEvent>` — Append a transition event to the ledger.  Generates a unique ID and timestamp, stores the event in memory, and appends it to the JSONL file.
<a id="member-query"></a>
- `query(filter: TransitionFilter): TransitionEvent[]` — Query transition events with filters.  All filter fields are optional and combined with AND logic. Results are sorted by timestamp descending (newest first).
<a id="member-gethistory"></a>
- `getHistory(entityId: string, limit?: number): TransitionEvent[]` — Get the transition history for a specific entity.
<a id="member-detectregressions"></a>
- `detectRegressions(entityId: string): TransitionEvent[]` — Detect regression patterns for an entity.  A regression occurs when a field's value reverts to a previous state (e.g., importance: 5 -> 8 -> 5, or status: active -> archived -> active).
<a id="member-compact"></a>
- `compact(olderThan: Date): Promise<number>` — Compact the ledger by removing entries older than a given date.  Rewrites the JSONL file with only the remaining entries.
<a id="member-load"></a>
- `load(): Promise<void>` — Load transition events from the JSONL file.  Handles missing files gracefully by starting with an empty ledger. Invalid JSON lines are silently skipped to handle partial writes.
<a id="member-size"></a>
- `size: number` — Get the number of events in the ledger.
<a id="member-flush"></a>
- `flush(): Promise<void>` — Wait until every append that an `attachToEmitter` listener started has settled.  A listener cannot return a promise to the code that emitted the event, so a caller that must not lose a ledger line, or must remove the ledger folder next, awaits this first. A listener that is already detached still has its started appends counted.
<a id="member-attachtoemitter"></a>
- `attachToEmitter(emitter: GraphEventEmitter, onError?: (error: unknown) => void): () => void` — Attach the ledger to a GraphEventEmitter to automatically record all entity, relation, and observation state changes.

## Examples

**In[1]:=**
```ts
const ledger = new TransitionLedger('./memory.jsonl');
await ledger.load();

// Append a transition
await ledger.append({
  entityId: 'Alice',
  field: 'importance',
  from: 5,
  to: 8,
  reason: 'Promoted to team lead',
});

// Query history
const history = ledger.getHistory('Alice');
```
*Not executed during generation.*

## See Also

[`TransitionEvent`](TransitionEvent.md) · [`TransitionFilter`](TransitionFilter.md) · [`BatchTransaction`](BatchTransaction.md) · [`canTransition`](canTransition.md) · [`createStorage`](createStorage.md) · [`createStorageFromPath`](createStorageFromPath.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/TransitionLedger.ts#L96`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/TransitionLedger.ts#L96)

<!-- END GENERATED -->
