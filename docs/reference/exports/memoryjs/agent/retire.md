[MemoryJS Reference](../../index.md) / [agent](index.md) / retire

# retire

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/GuardedComponentEdit.ts:678`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/GuardedComponentEdit.ts#L678)

**Usage**

```ts
retire(versionName, taskId, reason, deps)
```

Archive a guarded-edit version and record that it was retired after a task.

## Import

```ts
import { retire } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function retire(versionName: string, taskId: string, reason: string, deps: GuardedEditContext): Promise<Entity>
```

## See Also

[`applyGuardedEdit`](applyGuardedEdit.md) · [`GuardedChange`](GuardedChange.md) · [`GuardedEditContext`](GuardedEditContext.md) · [`GuardedEditError`](GuardedEditError.md) · [`GuardedEditErrorCode`](GuardedEditErrorCode.md) · [`GuardedEditResult`](GuardedEditResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/GuardedComponentEdit.ts#L678`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/GuardedComponentEdit.ts#L678)

<!-- END GENERATED -->
