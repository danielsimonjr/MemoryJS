[MemoryJS Reference](../../index.md) / [agent](index.md) / HeuristicManager

# HeuristicManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/HeuristicManager.ts:106`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/HeuristicManager.ts#L106)

**Usage**

```ts
new HeuristicManager(storage, entityManager)
```

Storage-backed heuristic registry.

## Import

```ts
import { HeuristicManager } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class HeuristicManager
new HeuristicManager(storage: IGraphStorage, entityManager: EntityManager): HeuristicManager
```

## Public Members

<a id="member-add"></a>
- `add(options: AddHeuristicOptions): Promise<HeuristicId>` — Register a new heuristic. Returns the generated `HeuristicId`.
<a id="member-get"></a>
- `get(id: HeuristicId | string): Heuristic | undefined` — Look up by id. Synchronous via the storage name-index. The storage must have loaded its file before the call: on a storage that has not, the index is empty and the lookup returns `undefined`. Every async method of this class loads first. On a storage that cannot load synchronously (JSONL segment mode, a file read by mmap) and has not loaded yet, this method throws `StorageNotLoadedError`: call `await storage.ensureLoaded()` first.
<a id="member-size"></a>
- `size(): Promise<number>` — Number of registered heuristics.
<a id="member-remove"></a>
- `remove(id: HeuristicId | string): Promise<boolean>` — Remove a heuristic. Returns true if it existed.
<a id="member-clear"></a>
- `clear(): Promise<void>` — Drop every heuristic.
<a id="member-match"></a>
- `match(input: string, options?: { limit?: number; minScore?: number; }): Promise<HeuristicMatch[]>` — Find heuristics whose condition matches the supplied input. Jaccard token-overlap × confidence, descending; ties broken by priority.
<a id="member-reinforce"></a>
- `reinforce(id: HeuristicId | string): Promise<HeuristicUpdateResult>` — Reinforce a heuristic: record a successful application. Bumps `support`; raises confidence asymptotically toward 1 via `new = old + (1 - old) * 0.1`. OCC-protected.
<a id="member-recordcontradiction"></a>
- `recordContradiction(id: HeuristicId | string): Promise<HeuristicUpdateResult>` — Record a contradiction: a counter-example. Bumps `contradictions`; lowers confidence symmetrically (`new = old - old * 0.2`). OCC-protected.
<a id="member-detectconflicts"></a>
- `detectConflicts(): Promise<HeuristicConflict[]>` — Detect conflicts across registered heuristics. Pair-wise comparison is O(n²); n is expected to stay small (typically < 100).
<a id="member-list"></a>
- `list(): Promise<Heuristic[]>` — Every registered heuristic.

## Examples

**In[1]:=**
```ts
const mgr = ctx.heuristicManager;
const id = await mgr.add({ condition: 'user asks for code review', action: 'request the PR URL first' });
const matches = await mgr.match('please review my code');
await mgr.reinforce(id);
```
*Not executed during generation.*

## See Also

[`AddHeuristicOptions`](AddHeuristicOptions.md) · [`HeuristicConflict`](HeuristicConflict.md) · [`HeuristicMatch`](HeuristicMatch.md) · [`HeuristicUpdateResult`](HeuristicUpdateResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/HeuristicManager.ts#L106`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/HeuristicManager.ts#L106)

<!-- END GENERATED -->
