[MemoryJS Reference](../../index.md) / [agent](index.md) / ToolAffordanceManager

# ToolAffordanceManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/ToolAffordanceManager.ts:76`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ToolAffordanceManager.ts#L76)

**Usage**

```ts
new ToolAffordanceManager(storage, entityManager, config)
```

Records rolling outcome statistics for each tool and suggests tools for a task hint.

## Import

```ts
import { ToolAffordanceManager } from '@danielsimonjr/memoryjs';
```

## Details

- Each tool has one `tool-affordance-<toolName>` entity. The manager keeps the success rate, failure modes and average duration over a rolling window.

## TypeScript Signatures

```ts
class ToolAffordanceManager
new ToolAffordanceManager(storage: IGraphStorage, entityManager: EntityManager, config?: ToolAffordanceManagerConfig): ToolAffordanceManager
```

## Public Members

<a id="member-recordoutcome"></a>
- `recordOutcome(toolName: string, input: RecordOutcomeInput): Promise<ToolAffordanceRecord>` — Record a single tool-call outcome. Creates the record on first call; subsequent calls append to the rolling window (dropping oldest beyond `rollingWindowSize`), recompute `successRate`, refresh `commonFailureModes`, and update `avgDurationMs`. OCC-protected on existing records — `VersionConflictError` re-throws to the caller.
<a id="member-get"></a>
- `get(toolName: string): ToolAffordanceRecord | undefined` — Sync lookup. The storage must have loaded its file before the call: on a storage that has not, the name index is empty and the lookup returns `undefined`. Every async method of this class loads first.  On a storage that cannot load synchronously (JSONL segment mode, a file read by mmap) and has not loaded yet, this method throws `StorageNotLoadedError`: call `await storage.ensureLoaded()` first.
<a id="member-rollingstats"></a>
- `rollingStats(toolName: string): ToolAffordanceStats | undefined` — Flat stats shape suitable for display / CLI / external metrics.  On a storage that cannot load synchronously (JSONL segment mode, a file read by mmap) and has not loaded yet, this method throws `StorageNotLoadedError`: call `await storage.ensureLoaded()` first.
<a id="member-suggesttool"></a>
- `suggestTool(taskHint: string, options?: SuggestToolOptions): Promise<ToolSuggestion[]>` — Suggest tools matching `taskHint`. v1 ranks by `successRate × recencyFactor` after a substring filter on `toolName`. Semantic re-rank deferred. Returns empty when no tools match.
<a id="member-list"></a>
- `list(): Promise<ToolAffordanceRecord[]>` — Every record.
<a id="member-remove"></a>
- `remove(toolName: string): Promise<boolean>` — Drop the record for a tool. Returns `true` if it existed.

## See Also

[`RecordOutcomeInput`](RecordOutcomeInput.md) · [`SuggestToolOptions`](SuggestToolOptions.md) · [`ToolAffordanceManagerConfig`](ToolAffordanceManagerConfig.md) · [`ToolAffordanceStats`](ToolAffordanceStats.md) · [`ToolSuggestion`](ToolSuggestion.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ToolAffordanceManager.ts#L76`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ToolAffordanceManager.ts#L76)

<!-- END GENERATED -->
