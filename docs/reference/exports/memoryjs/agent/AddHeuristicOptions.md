[MemoryJS Reference](../../index.md) / [agent](index.md) / AddHeuristicOptions

# AddHeuristicOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/HeuristicManager.ts:42`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/HeuristicManager.ts#L42)

**Usage**

```ts
interface AddHeuristicOptions
```

Input shape for `add`.

## Import

```ts
import type { AddHeuristicOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AddHeuristicOptions
```

## Public Members

<a id="member-condition"></a>
- `condition: string` — *Unverified: no doc comment*
<a id="member-action"></a>
- `action: string` — *Unverified: no doc comment*
<a id="member-priority"></a>
- `priority?: number` — *Unverified: no doc comment*
<a id="member-initialconfidence"></a>
- `initialConfidence?: number` — Initial confidence (default 0.5 — neutral).
<a id="member-importance"></a>
- `importance?: number` — Optional importance applied to the persisted entity. Default 5.
<a id="member-agentid"></a>
- `agentId?: string` — Optional owning agent.
<a id="member-id"></a>
- `id?: HeuristicId` — Optional explicit id. When supplied and an entity with this id already exists, `add` returns the existing id without writing — the path used by content-addressed extractors like `HeuristicExtractionStage` to make extraction idempotent. The caller is responsible for ensuring `id` reflects content (e.g. `h_<sha256(condition|action)>`).

## See Also

[`HeuristicConflict`](HeuristicConflict.md) · [`HeuristicManager`](HeuristicManager.md) · [`HeuristicMatch`](HeuristicMatch.md) · [`HeuristicUpdateResult`](HeuristicUpdateResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/HeuristicManager.ts#L42`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/HeuristicManager.ts#L42)

<!-- END GENERATED -->
