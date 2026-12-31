[MemoryJS Reference](../../index.md) / [agent](index.md) / SQLiteBackend

# SQLiteBackend

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/SQLiteBackend.ts:69`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SQLiteBackend.ts#L69)

**Usage**

```ts
new SQLiteBackend(memoryEngine, decayEngine, options?)
```

Durable `IMemoryBackend` that stores turns as graph entities through `MemoryEngine`.

## Import

```ts
import { SQLiteBackend } from '@danielsimonjr/memoryjs';
```

## Details

- By default `add` runs the dedup chain of the engine. Decay scoring uses `DecayEngine`.

### TypeScript signatures

```ts
class SQLiteBackend
new SQLiteBackend(memoryEngine: MemoryEngine, decayEngine: DecayEngine, options?: SQLiteBackendOptions): SQLiteBackend
```

## Public Members

<a id="member-add"></a>
- `add(turn: MemoryTurn): Promise<void>` — *Unverified: no doc comment*
<a id="member-get-weighted"></a>
- `get_weighted(query: string, sessionId: string, options?: GetWeightedOptions): Promise<WeightedTurn[]>` — *Unverified: no doc comment*
<a id="member-delete-session"></a>
- `delete_session(sessionId: string): Promise<void>` — *Unverified: no doc comment*
<a id="member-list-sessions"></a>
- `list_sessions(): Promise<string[]>` — *Unverified: no doc comment*

## See Also

[`SQLiteBackendOptions`](SQLiteBackendOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/SQLiteBackend.ts#L69`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SQLiteBackend.ts#L69)

<!-- END GENERATED -->
