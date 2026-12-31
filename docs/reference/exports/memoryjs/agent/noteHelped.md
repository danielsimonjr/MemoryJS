[MemoryJS Reference](../../index.md) / [agent](index.md) / noteHelped

# noteHelped

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/GuardedComponentEdit.ts:629`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/GuardedComponentEdit.ts#L629)

**Usage**

```ts
noteHelped(versionName, taskId, deps)
```

Publish a guarded-edit version (or un-archive it) and record that it helped a task.

## Import

```ts
import { noteHelped } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function noteHelped(versionName: string, taskId: string, deps: GuardedEditContext): Promise<Entity>
```

## See Also

[`applyGuardedEdit`](applyGuardedEdit.md) · [`GuardedChange`](GuardedChange.md) · [`GuardedEditContext`](GuardedEditContext.md) · [`GuardedEditError`](GuardedEditError.md) · [`GuardedEditErrorCode`](GuardedEditErrorCode.md) · [`GuardedEditResult`](GuardedEditResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/GuardedComponentEdit.ts#L629`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/GuardedComponentEdit.ts#L629)

<!-- END GENERATED -->
