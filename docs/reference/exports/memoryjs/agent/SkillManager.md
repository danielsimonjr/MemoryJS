[MemoryJS Reference](../../index.md) / [agent](index.md) / SkillManager

# SkillManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/skills/SkillManager.ts:120`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/skills/SkillManager.ts#L120)

**Usage**

```ts
new SkillManager(storage, entityManager)
```

Skill registry facade over graph storage.

## Import

```ts
import { SkillManager } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class SkillManager
new SkillManager(storage: IGraphStorage, entityManager?: EntityManager): SkillManager
```

## Public Members

<a id="member-setsemanticsearch"></a>
- `setSemanticSearch(search: SkillSimilarityProvider | undefined): void` — Enable the semantic half of {@link match}. Pass `undefined` to disable it again.
<a id="member-add"></a>
- `add(input: AddSkillInput): Promise<SkillId>` — Register a skill. A live (non-retired) skill whose `sha256(name + '\0' + body)` matches returns its id without writing.
<a id="member-get"></a>
- `get(id: SkillId | string): SkillRecord | undefined` — Look up a skill by id. Synchronous via the storage name index.  On a storage that cannot load synchronously (JSONL segment mode, a file read by mmap) and has not loaded yet, this method throws `StorageNotLoadedError`: call `await storage.ensureLoaded()` first.
<a id="member-list"></a>
- `list(options?: SkillListOptions): Promise<SkillRecord[]>` — List skills, optionally filtered. Retired skills are excluded unless requested.
<a id="member-update"></a>
- `update(id: SkillId | string, patch: SkillPatch, options: { expectedVersion: number; }): Promise<SkillUpdateResult>` — Apply a patch with optimistic concurrency. `expectedVersion` must equal the live entity version; otherwise nothing is written.
<a id="member-retire"></a>
- `retire(id: SkillId | string, reason: string): Promise<SkillRetireResult>` — Retire a skill. Retired skills are kept (never deleted) and skipped by {@link match} and {@link list} unless requested.
<a id="member-match"></a>
- `match(taskHint: string, options?: SkillMatchOptions): Promise<SkillMatch[]>` — Rank non-retired skills against a task hint. Lexical score is the Jaccard of stopword-free tokens over `description + scope.domains + scope.tasks`. With a semantic provider set, the score is `0.5 × lexical + 0.5 × cosine`. Ties break by `helped − hurt` (descending), then by id.
<a id="member-recordoutcome"></a>
- `recordOutcome(id: SkillId | string, outcome: SkillOutcome): Promise<SkillOutcomeResult>` — Increment one outcome counter. Counters are part of the record, so the entity version advances.
<a id="member-loadforcontext"></a>
- `loadForContext(ids: readonly (SkillId | string)[], options: SkillContextOptions): string` — Render skills as Markdown for a solver prompt. Each skill is a `###` heading plus a fenced block. Skills are added in the given order until the budget is spent. The last one that does not fit is cut at a word boundary. Unknown and retired ids are skipped.  On a storage that cannot load synchronously (JSONL segment mode, a file read by mmap) and has not loaded yet, this method throws `StorageNotLoadedError`: call `await storage.ensureLoaded()` first.
<a id="member-setpublishedhash"></a>
- `setPublishedHash(id: SkillId | string, hash: string): Promise<"updated" | "not-found">` — Record the SKILL.md hash written by the last publish. Bookkeeping only: a non-OCC `updateEntity`, so neither `version` nor `lastUpdatedAt` moves (the published text and the OCC baseline are unchanged by it).

## See Also

[`AddSkillInput`](AddSkillInput.md) · [`SkillContextOptions`](SkillContextOptions.md) · [`SkillListOptions`](SkillListOptions.md) · [`SkillMatch`](SkillMatch.md) · [`SkillMatchOptions`](SkillMatchOptions.md) · [`SkillOutcome`](SkillOutcome.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/SkillManager.ts#L120`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/skills/SkillManager.ts#L120)

<!-- END GENERATED -->
