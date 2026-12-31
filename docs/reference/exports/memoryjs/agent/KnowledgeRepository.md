[MemoryJS Reference](../../index.md) / [agent](index.md) / KnowledgeRepository

# KnowledgeRepository

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/knowledge/KnowledgeRepository.ts:187`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/KnowledgeRepository.ts#L187)

**Usage**

```ts
new KnowledgeRepository(options)
```

The Recursa knowledge repository `K`: snapshots, diffs, validated revisions, rollback and budgeted context loading. Composes skills + instruction sets + failures; heuristics/reflections/project context enter `K` only as snapshot `memoryRefs`; `loadForContext` orders instructions → skills → failure lessons.

## Import

```ts
import { KnowledgeRepository } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class KnowledgeRepository
new KnowledgeRepository(options: KnowledgeRepositoryOptions): KnowledgeRepository
```

## Public Members

<a id="member-snapshot"></a>
- `snapshot(label?: string): Promise<KnowledgeSnapshotRecord>` — Persist the current payload as `K-<n>` (n = number of existing snapshots). The label is metadata only.
<a id="member-getsnapshot"></a>
- `getSnapshot(id: string): Promise<KnowledgeSnapshotRecord | undefined>` — Read one stored snapshot.
<a id="member-diff"></a>
- `diff(aId: string, bId: string): Promise<KnowledgeDiff | undefined>` — Difference between two stored snapshots, read as "a to b". `diff(b, a)` is the mirror of `diff(a, b)`; see {@link KnowledgeDiff}.
<a id="member-applyrevision"></a>
- `applyRevision(revision: KnowledgeRevisionRecord, options: { expectedSnapshotId: string; }): Promise<ApplyResult>` — Validate and apply a revision, all-or-nothing.  1. Conflict check: the live digest must equal the digest stored on    `expectedSnapshotId`. An unknown id is a conflict. 2. Every op is applied to an in-memory clone. The first failing op yields    `rejected` with its index and nothing is written. 3. The diff between clone and live state is written in one batch, then a    new snapshot labelled `revision:<revision.id>` is taken (see    {@link KnowledgeRepository.snapshotForRevision}).
<a id="member-rollbackto"></a>
- `rollbackTo(snapshotId: string): Promise<RollbackResult>` — Restore skills and instruction sections from a stored snapshot. Skills added after it are retired (never deleted) and instruction sets that exist now but not in the target are left as they are; both mean the new snapshot (labelled `rollback:<snapshotId>`) still differs in digest from the target.
<a id="member-cloneforvalidation"></a>
- `cloneForValidation(): Promise<ScratchKnowledge>` — Scratch copy of `K` for validating a revision; its ops never touch storage. Skills rank with the lexical scorer of `SkillManager.match` (no semantic blend in scratch).
<a id="member-snapshotforrevision"></a>
- `snapshotForRevision(revisionId: string): Promise<KnowledgeSnapshotRecord | undefined>` — Snapshot taken when a revision was applied (label `revision:<id>`), for crash-safe re-apply checks.
<a id="member-skillidsfortasks"></a>
- `skillIdsForTasks(taskIds: readonly string[]): Promise<SkillId[]>` — Live skills learned for the given tasks (`scope.tasks` contains `task:<id>`).
<a id="member-livedigest"></a>
- `liveDigest(): Promise<string>` — Digest of live `K`, without writing a snapshot.
<a id="member-loadforcontext"></a>
- `loadForContext(options: LoadForContextOptions): Promise<LoadedKnowledge>` — Assemble the context for a task: instructions for `role`, then matched skills, then failure lessons. Sections are included in that order and the first item that would exceed the budget stops the list.

## Examples

**In[1]:=**
```ts
const repo = new KnowledgeRepository({ storage, instructionSets, skills, failures });
const k0 = await repo.snapshot('baseline');
const result = await repo.applyRevision(revision, { expectedSnapshotId: k0.id });
```
*Not executed during generation.*

## See Also

[`ApplyResult`](ApplyResult.md) · [`FailureLookupLike`](FailureLookupLike.md) · [`KnowledgeRepositoryOptions`](KnowledgeRepositoryOptions.md) · [`LearningLoadedKnowledge`](LearningLoadedKnowledge.md) · [`LoadedKnowledge`](LoadedKnowledge.md) · [`LoadForContextOptions`](LoadForContextOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/KnowledgeRepository.ts#L187`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/KnowledgeRepository.ts#L187)

<!-- END GENERATED -->
