[MemoryJS Reference](../../index.md) / [agent](index.md) / InMemoryBackend

# InMemoryBackend

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/InMemoryBackend.ts:41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/InMemoryBackend.ts#L41)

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

### TypeScript signatures

```ts
class InMemoryBackend
new InMemoryBackend(decayEngine: DecayEngine): InMemoryBackend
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

[`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md) · [`AccountantState`](AccountantState.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/InMemoryBackend.ts#L41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/InMemoryBackend.ts#L41)

<!-- END GENERATED -->
