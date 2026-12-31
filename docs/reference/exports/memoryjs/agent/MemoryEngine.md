[MemoryJS Reference](../../index.md) / [agent](index.md) / MemoryEngine

# MemoryEngine

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/MemoryEngine.ts:144`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/MemoryEngine.ts#L144)

**Usage**

```ts
new MemoryEngine(storage, entityManager, episodicMemory, workingMemory, importanceScorer, semanticSearch?, embeddingService?, config?)
```

Adds conversation turns to memory with a tiered dedup chain and importance scoring.

## Import

```ts
import { MemoryEngine } from '@danielsimonjr/memoryjs';
```

## Details

- Writes for one session run in sequence through a per-session queue. The engine emits events on `events` for added, duplicate, blocked and deleted turns.

### TypeScript signatures

```ts
class MemoryEngine
new MemoryEngine(storage: IGraphStorage, entityManager: EntityManager, episodicMemory: EpisodicMemoryManager, workingMemory: WorkingMemoryManager, importanceScorer: ImportanceScorer, semanticSearch?: SemanticSearch | null, embeddingService?: EmbeddingService | null, config?: MemoryEngineConfig): MemoryEngine
```

## Public Members

<a id="member-events"></a>
- `readonly events: EventEmitter<any>` — *Unverified: no doc comment*
<a id="member-addturn"></a>
- `addTurn(content: string, options: AddTurnOptions): Promise<AddTurnResult>` — *Unverified: no doc comment*
<a id="member-getsessionturns"></a>
- `getSessionTurns(sessionId: string, options?: { limit?: number; role?: 'user' | 'assistant' | 'system'; }): Promise<AgentEntity[]>` — *Unverified: no doc comment*
<a id="member-getrepeatedturncount"></a>
- `getRepeatedTurnCount(sessionId: string): number` — Number of turns the dedup chain rejected for a session in this process. The count is not persisted and resets on deleteSession.
<a id="member-checkduplicate"></a>
- `checkDuplicate(content: string, sessionId: string): Promise<DuplicateCheckResult>` — *Unverified: no doc comment*
<a id="member-deletesession"></a>
- `deleteSession(sessionId: string): Promise<{ deleted: number; }>` — *Unverified: no doc comment*
<a id="member-listsessions"></a>
- `listSessions(): Promise<string[]>` — *Unverified: no doc comment*

## See Also

[`AddTurnOptions`](AddTurnOptions.md) · [`AddTurnResult`](AddTurnResult.md) · [`DedupTier`](DedupTier.md) · [`DuplicateCheckResult`](DuplicateCheckResult.md) · [`MemoryEngineConfig`](MemoryEngineConfig.md) · [`MemoryEngineEventName`](MemoryEngineEventName.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/MemoryEngine.ts#L144`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/MemoryEngine.ts#L144)

<!-- END GENERATED -->
