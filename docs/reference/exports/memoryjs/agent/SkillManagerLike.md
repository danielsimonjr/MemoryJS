[MemoryJS Reference](../../index.md) / [agent](index.md) / SkillManagerLike

# SkillManagerLike

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/knowledge/KnowledgeRepository.ts:73`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/KnowledgeRepository.ts#L73)

**Usage**

```ts
interface SkillManagerLike
```

Structural view of the RS-2 `SkillManager` API (only `match` is called; the rest is declared for an explicit contract).

## Import

```ts
import type { SkillManagerLike } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SkillManagerLike
```

## Public Members

<a id="member-add"></a>
- `add(input: Omit<SkillRecord, 'id' | 'createdAt' | 'lastUpdatedAt' | 'stats' | 'retired'>): Promise<SkillId>` — Add a skill; returns its id (content-hash dedup).
<a id="member-get"></a>
- `get(id: SkillId | string): SkillRecord | undefined` — Look up one skill by id.
<a id="member-list"></a>
- `list(options?: { kind?: SkillRecord['kind']; domain?: string; includeRetired?: boolean; }): Promise<SkillRecord[]>` — List skills, optionally filtered.
<a id="member-update"></a>
- `update(id: SkillId | string, patch: Partial<Pick<SkillRecord, 'body' | 'description' | 'scope' | 'uncertainty' | 'sources'>>, options?: { expectedVersion?: number; }): Promise<unknown>` — Patch a skill (OCC through `expectedVersion`).
<a id="member-retire"></a>
- `retire(id: SkillId | string, reason: string): Promise<unknown>` — Retire a skill (never deleted).
<a id="member-match"></a>
- `match(taskHint: string, options?: { limit?: number; minScore?: number; }): Promise<SkillMatchLike[]>` — Rank skills for a task hint. Retired skills are excluded.
<a id="member-recordoutcome"></a>
- `recordOutcome(id: SkillId | string, outcome: 'applied' | 'helped' | 'hurt'): Promise<unknown>` — Record an application outcome.
<a id="member-loadforcontext"></a>
- `loadForContext(ids: readonly (SkillId | string)[], options?: { budgetTokens?: number; multiplier?: number; }): string | Promise<string>` — Render skills to Markdown within a budget (sync in `SkillManager`; unused by the repository).

## See Also

[`ApplyResult`](ApplyResult.md) · [`FailureLookupLike`](FailureLookupLike.md) · [`KnowledgeRepository`](KnowledgeRepository.md) · [`KnowledgeRepositoryOptions`](KnowledgeRepositoryOptions.md) · [`LearningLoadedKnowledge`](LearningLoadedKnowledge.md) · [`LoadedKnowledge`](LoadedKnowledge.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/KnowledgeRepository.ts#L73`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/KnowledgeRepository.ts#L73)

<!-- END GENERATED -->
