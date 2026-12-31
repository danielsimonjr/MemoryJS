[MemoryJS Reference](../../index.md) / [agent](index.md) / InMemoryBackend

# InMemoryBackend

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/InMemoryBackend.ts:41`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/InMemoryBackend.ts#L41)

**Usage**

```ts
new InMemoryBackend(decayEngine)
```

Ephemeral `IMemoryBackend` that keeps turns in a per-session in-process list.

## Import

```ts
import { InMemoryBackend } from '@danielsimonjr/memoryjs';
```

## Details

- Data does not survive the process. Use `SQLiteBackend` for durable storage.

## TypeScript Signatures

```ts
class InMemoryBackend
new InMemoryBackend(decayEngine: DecayEngine): InMemoryBackend
```

## Public Members

<a id="member-add"></a>
- `add(turn: MemoryTurn): Promise<void>` — PRD MEM-04: persist a turn. `turn.sessionId` is authoritative — there is no separate `sessionId` parameter. Idempotency is backend-defined: `SQLiteBackend` runs the four-tier dedup chain by default; on a duplicate hit, the call is a silent no-op (no event fires through this interface — events live on `MemoryEngine.events`).
<a id="member-get-weighted"></a>
- `get_weighted(query: string, sessionId: string, options?: GetWeightedOptions): Promise<WeightedTurn[]>` — PRD MEM-04: return turns in weighted-by-decay order, scoped to the given session. The score is `DecayEngine.calculatePrdEffectiveImportance` combined with optional query-relevance signal (semantic backends use embedding similarity; lexical backends use BM25 or token overlap).  Note the snake_case method name preserved from the PRD.
<a id="member-delete-session"></a>
- `delete_session(sessionId: string): Promise<void>` — Delete every turn in the session. Idempotent: missing session → no-op.
<a id="member-list-sessions"></a>
- `list_sessions(): Promise<string[]>` — Enumerate every distinct sessionId currently held by this backend.

## See Also

[`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md) · [`AccountantState`](AccountantState.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/InMemoryBackend.ts#L41`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/InMemoryBackend.ts#L41)

<!-- END GENERATED -->
