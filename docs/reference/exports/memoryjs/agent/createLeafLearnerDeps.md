[MemoryJS Reference](../../index.md) / [agent](index.md) / createLeafLearnerDeps

# createLeafLearnerDeps

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/learning/LeafLearnerDeps.ts:60`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LeafLearnerDeps.ts#L60)

**Usage**

```ts
createLeafLearnerDeps(parts)
```

Build the leaf learner's diagnoser and editor adapters over the real RS-15 / RS-16 classes.

## Import

```ts
import { createLeafLearnerDeps } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** parts - Real diagnoser and editor, round-context getters, and optional solver instruction set and session.
- **Returns:** Adapters with the `*Like` signatures the leaf learner calls.

### TypeScript signatures

```ts
function createLeafLearnerDeps(parts: LeafDepsParts): LeafLearnerDeps
```

## See Also

[`LeafDepsParts`](LeafDepsParts.md) · [`LeafLearnerDeps`](LeafLearnerDeps.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/LeafLearnerDeps.ts#L60`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LeafLearnerDeps.ts#L60)

<!-- END GENERATED -->
