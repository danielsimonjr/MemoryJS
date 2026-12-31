[MemoryJS Reference](../../index.md) / [agent](index.md) / DuplicateCheckResult

# DuplicateCheckResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/MemoryEngine.ts:101`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/MemoryEngine.ts#L101)

**Usage**

```ts
interface DuplicateCheckResult
```

Result of a duplicate check. `match` and `tier` are present only when `isDuplicate` is true.

## Import

```ts
import type { DuplicateCheckResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface DuplicateCheckResult
```

## Public Members

<a id="member-isduplicate"></a>
- `isDuplicate: boolean` — *Unverified: no doc comment*
<a id="member-match"></a>
- `match?: AgentEntity` — *Unverified: no doc comment*
<a id="member-tier"></a>
- `tier?: DedupTier` — *Unverified: no doc comment*

## See Also

[`AddTurnOptions`](AddTurnOptions.md) · [`AddTurnResult`](AddTurnResult.md) · [`DedupTier`](DedupTier.md) · [`MemoryEngine`](MemoryEngine.md) · [`MemoryEngineConfig`](MemoryEngineConfig.md) · [`MemoryEngineEventName`](MemoryEngineEventName.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/MemoryEngine.ts#L101`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/MemoryEngine.ts#L101)

<!-- END GENERATED -->
