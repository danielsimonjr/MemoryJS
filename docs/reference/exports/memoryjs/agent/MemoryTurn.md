[MemoryJS Reference](../../index.md) / [agent](index.md) / MemoryTurn

# MemoryTurn

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/MemoryBackend.ts:31`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/MemoryBackend.ts#L31)

**Usage**

```ts
interface MemoryTurn
```

The unit of conversation memory the backend round-trips. Distinct from `AgentEntity`: this is a thinner shape designed to map cleanly to PRD MEM-04 `add()` / `get_weighted()`. Adapters translate to/from `AgentEntity` at the storage boundary.

## Import

```ts
import type { MemoryTurn } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface MemoryTurn
```

## Public Members

<a id="member-id"></a>
- `id: string` — Stable turn identifier.  **Per-backend honoring:** - `InMemoryBackend` — caller-supplied `id` is honored verbatim. - `SQLiteBackend` — caller-supplied `id` is **silently overridden**   by an engine-generated entity name unless `preserveCallerIds: true`   is set on the backend (which currently throws, pending a future   `storage.renameEntity` primitive).  Callers that need stable cross-backend IDs should not rely on this field round-tripping unchanged today.
<a id="member-sessionid"></a>
- `sessionId: string` — Session this turn belongs to. Authoritative for routing + filtering.
<a id="member-content"></a>
- `content: string` — Raw turn content (no role prefix — adapters add `[role=...]` on write).
<a id="member-role"></a>
- `role: "user" | "assistant" | "system"` — Speaker role. Determines role-prefix on storage.
<a id="member-importance"></a>
- `importance: number` — Importance score in PRD range [1.0, 3.0]. Adapters using the legacy memoryjs scale [0, 10] convert at the boundary via `DecayEngine.calculatePrdEffectiveImportance`.
<a id="member-createdat"></a>
- `createdAt: string` — ISO-8601 creation timestamp.  **Per-backend honoring:** - `InMemoryBackend` — caller-supplied `createdAt` is honored verbatim. - `SQLiteBackend` — caller-supplied `createdAt` is **silently   overridden** by `EpisodicMemoryManager.createEpisode`'s   `new Date().toISOString()`.  Set by the engine on read.
<a id="member-lastaccessedat"></a>
- `lastAccessedAt?: string` — ISO-8601 most-recent-access timestamp. Updated by `get_weighted`.
<a id="member-accesscount"></a>
- `accessCount?: number` — Total reads of this turn through `get_weighted`.
<a id="member-embedding"></a>
- `embedding?: number[]` — Optional dense embedding vector (semantic recall).
<a id="member-metadata"></a>
- `metadata?: Record<string, unknown>` — Caller metadata round-tripped opaquely.  **Per-backend honoring:** - `InMemoryBackend` — full round-trip via the in-memory `MemoryTurn` map. - `SQLiteBackend` — currently dropped on write; round-trip returns   `undefined`. Future enhancement could thread metadata through the   `agentMetadata` JSON-blob column shipped in T06b.

## See Also

[`GetWeightedOptions`](GetWeightedOptions.md) · [`IMemoryBackend`](IMemoryBackend.md) · [`WeightedTurn`](WeightedTurn.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/MemoryBackend.ts#L31`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/MemoryBackend.ts#L31)

<!-- END GENERATED -->
