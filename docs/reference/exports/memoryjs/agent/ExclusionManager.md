[MemoryJS Reference](../../index.md) / [agent](index.md) / ExclusionManager

# ExclusionManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/ExclusionManager.ts:65`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ExclusionManager.ts#L65)

**Usage**

```ts
new ExclusionManager(storage, entityManager)
```

Stores `do_not_remember` exclusion rules and matches content against them.

## Import

```ts
import { ExclusionManager } from '@danielsimonjr/memoryjs';
```

## Details

- A rule can delete matching existing content and block matching future writes. Matching uses substrings only.

### TypeScript signatures

```ts
class ExclusionManager
new ExclusionManager(storage: IGraphStorage, entityManager: EntityManager): ExclusionManager
```

## Public Members

<a id="member-add"></a>
- `add(input: AddExclusionRuleInput): Promise<ExclusionRule>` — Register a new exclusion rule. When `scope` includes `'past-only'` or `'both'`, runs the past-scan and hard-deletes matching entities before returning the rule (with `deletedCount` populated).
<a id="member-check"></a>
- `check(content: string, entityType?: string): Promise<ExclusionCheckResult>` — Check whether the supplied `content` matches any active rule with a forward-blocking scope (`'future-only'` or `'both'`). Past-only rules are intentionally skipped — they record a hard-deletion event but don't block future writes. Optional `entityType` narrows the rule set: a rule with an `entityType` restriction applies only when the candidate write's `entityType` matches.
<a id="member-findmatchingmemories"></a>
- `findMatchingMemories(input: AddExclusionRuleInput): Promise<Entity[]>` — Dry-run: return matching memories for a candidate rule without persisting it.
<a id="member-list"></a>
- `list(): Promise<ExclusionRule[]>` — All registered rules.
<a id="member-remove"></a>
- `remove(id: string): Promise<boolean>` — Drop a rule. Does NOT restore memories previously deleted by the rule — that contract is intentional, matching the catalog's "user said forget" semantics.

## See Also

[`AddExclusionRuleInput`](AddExclusionRuleInput.md) · [`ExclusionCheckResult`](ExclusionCheckResult.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ExclusionManager.ts#L65`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ExclusionManager.ts#L65)

<!-- END GENERATED -->
