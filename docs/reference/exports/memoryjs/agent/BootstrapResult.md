[MemoryJS Reference](../../index.md) / [agent](index.md) / BootstrapResult

# BootstrapResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/bootstrap/Bootstrapper.ts:93`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/Bootstrapper.ts#L93)

**Usage**

```ts
interface BootstrapResult
```

Result of {@link Bootstrapper.run}.

## Import

```ts
import type { BootstrapResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface BootstrapResult
```

## Public Members

<a id="member-snapshotid"></a>
- `snapshotId: string` — Id of the `bootstrap` knowledge snapshot.
<a id="member-navigationmap"></a>
- `navigationMap: NavigationMap` — Navigation map of the corpus.
<a id="member-taskids"></a>
- `taskIds: string[]` — Practice task ids.
<a id="member-learn"></a>
- `learn?: LearnResult` — Learning result, when a solver was given and tasks exist.
<a id="member-notesskillid"></a>
- `notesSkillId: SkillId` — Id of the exploration-notes skill.
<a id="member-audit"></a>
- `audit: RubricIssue[]` — Rubric audit findings on the practice tasks.

## See Also

[`BootstrapLearner`](BootstrapLearner.md) · [`Bootstrapper`](Bootstrapper.md) · [`BootstrapperDeps`](BootstrapperDeps.md) · [`BootstrapRunInput`](BootstrapRunInput.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/Bootstrapper.ts#L93`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/Bootstrapper.ts#L93)

<!-- END GENERATED -->
