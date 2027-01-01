[MemoryJS Reference](../../index.md) / [agent](index.md) / HeuristicConflict

# HeuristicConflict

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/HeuristicManager.ts:71`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/HeuristicManager.ts#L71)

**Usage**

```ts
interface HeuristicConflict
```

Pair-wise conflict detection result.

## Import

```ts
import type { HeuristicConflict } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface HeuristicConflict
```

## Public Members

<a id="member-a"></a>
- `a: Heuristic` — *Unverified: no doc comment*
<a id="member-b"></a>
- `b: Heuristic` — *Unverified: no doc comment*
<a id="member-kind"></a>
- `kind: "contradiction" | "overlap"` — `'overlap'` = same condition, different actions; `'contradiction'` = directly opposing actions on overlapping conditions.
<a id="member-reason"></a>
- `reason: string` — Free-text explanation suitable for surfacing to the user.

## See Also

[`AddHeuristicOptions`](AddHeuristicOptions.md) · [`HeuristicManager`](HeuristicManager.md) · [`HeuristicMatch`](HeuristicMatch.md) · [`HeuristicUpdateResult`](HeuristicUpdateResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/HeuristicManager.ts#L71`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/HeuristicManager.ts#L71)

<!-- END GENERATED -->
