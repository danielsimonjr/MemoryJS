[MemoryJS Reference](../../index.md) / [agent](index.md) / ArchiveReflectionResult

# ArchiveReflectionResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/AgentReflectionManager.ts:41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/AgentReflectionManager.ts#L41)

**Usage**

```ts
type ArchiveReflectionResult
```

Discriminated return from `archive`. Mirrors `MarkResolvedResult`.

## Import

```ts
import type { ArchiveReflectionResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type ArchiveReflectionResult =
  | 'archived'
  | 'not-found'
  | 'already-archived'
  | 'vanished-mid-update'
  | 'conflict';
```

## See Also

[`AgentReflectionManager`](AgentReflectionManager.md) · [`ListReflectionsOptions`](ListReflectionsOptions.md) · [`ReflectionEntityOptions`](ReflectionEntityOptions.md) · [`ReflectionInput`](ReflectionInput.md) · [`ReflectionMemoryManager`](ReflectionMemoryManager.md) · [`ReflectionMemoryManagerConfig`](ReflectionMemoryManagerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/AgentReflectionManager.ts#L41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/AgentReflectionManager.ts#L41)

<!-- END GENERATED -->
