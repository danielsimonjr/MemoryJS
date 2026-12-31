[MemoryJS Reference](../../index.md) / [agent](index.md) / AddTurnOptions

# AddTurnOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/MemoryEngine.ts:51`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/MemoryEngine.ts#L51)

**Usage**

```ts
interface AddTurnOptions
```

Input for `MemoryEngine.addTurn`: the session, the speaker role, optional owner ids and scoring hints.

## Import

```ts
import type { AddTurnOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AddTurnOptions
```

## Public Members

<a id="member-sessionid"></a>
- `sessionId: string` — *Unverified: no doc comment*
<a id="member-role"></a>
- `role: "assistant" | "system" | "user"` — *Unverified: no doc comment*
<a id="member-agentid"></a>
- `agentId?: string` — *Unverified: no doc comment*
<a id="member-projectid"></a>
- `projectId?: string` — *Unverified: no doc comment*
<a id="member-importance"></a>
- `importance?: number` — *Unverified: no doc comment*
<a id="member-metadata"></a>
- `metadata?: Record<string, unknown>` — *Unverified: no doc comment*
<a id="member-querycontext"></a>
- `queryContext?: string` — *Unverified: no doc comment*
<a id="member-recentturns"></a>
- `recentTurns?: string[]` — *Unverified: no doc comment*
<a id="member-skipdedup"></a>
- `skipDedup?: boolean` — When `true`, skip the four-tier dedup chain and write the turn unconditionally. Intended for bulk imports that were de-duplicated upstream (`SQLiteBackend` with `dedupOnAdd=false`). Exclusion rules still apply. Default `false`.

## See Also

[`AddTurnResult`](AddTurnResult.md) · [`DedupTier`](DedupTier.md) · [`DuplicateCheckResult`](DuplicateCheckResult.md) · [`MemoryEngine`](MemoryEngine.md) · [`MemoryEngineConfig`](MemoryEngineConfig.md) · [`MemoryEngineEventName`](MemoryEngineEventName.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/MemoryEngine.ts#L51`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/MemoryEngine.ts#L51)

<!-- END GENERATED -->
