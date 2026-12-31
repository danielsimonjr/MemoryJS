[MemoryJS Reference](../../index.md) / [agent](index.md) / AddTurnResult

# AddTurnResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/MemoryEngine.ts:83`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/MemoryEngine.ts#L83)

**Usage**

```ts
interface AddTurnResult
```

Result of `addTurn`. `entity` is `undefined` when `blocked === true` (the write never happened); narrow on `!blocked` before accessing it.

## Import

```ts
import type { AddTurnResult } from '@danielsimonjr/memoryjs';
```

## Details

- **v2.0.x change**: `entity` became optional in v2.0.x to support the Phase 3 `do_not_remember` write-block path. Callers should narrow on `result.blocked` (or `result.entity != null`) before dereferencing fields that only exist on the success path.

### TypeScript signatures

```ts
interface AddTurnResult
```

## Public Members

<a id="member-entity"></a>
- `entity?: AgentEntity` — Created or matched entity. Absent when `blocked === true`.
<a id="member-duplicatedetected"></a>
- `duplicateDetected: boolean` — *Unverified: no doc comment*
<a id="member-duplicateof"></a>
- `duplicateOf?: string` — *Unverified: no doc comment*
<a id="member-duplicatetier"></a>
- `duplicateTier?: DedupTier` — *Unverified: no doc comment*
<a id="member-importancescore"></a>
- `importanceScore: number` — *Unverified: no doc comment*
<a id="member-blocked"></a>
- `blocked?: boolean` — Set to `true` when an `ExclusionRule` matched the write attempt.
<a id="member-blockedbyruleid"></a>
- `blockedByRuleId?: string` — Id of the matching rule (when `blocked === true`).
<a id="member-blockedreason"></a>
- `blockedReason?: string` — Free-text reason copied from the rule.

## See Also

[`AddTurnOptions`](AddTurnOptions.md) · [`DedupTier`](DedupTier.md) · [`DuplicateCheckResult`](DuplicateCheckResult.md) · [`MemoryEngine`](MemoryEngine.md) · [`MemoryEngineConfig`](MemoryEngineConfig.md) · [`MemoryEngineEventName`](MemoryEngineEventName.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/MemoryEngine.ts#L83`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/MemoryEngine.ts#L83)

<!-- END GENERATED -->
