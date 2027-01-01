[MemoryJS Reference](../../index.md) / [agent](index.md) / HeuristicUpdateResult

# HeuristicUpdateResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/HeuristicManager.ts:89`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/HeuristicManager.ts#L89)

**Usage**

```ts
type HeuristicUpdateResult
```

Discriminated result from `reinforce` / `recordContradiction`. Mirrors the `MarkResolvedResult` / `ArchiveReflectionResult` shape (Sprint cross-cut #55) so consumers branch the same way across agent-memory managers.

## Import

```ts
import type { HeuristicUpdateResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type HeuristicUpdateResult =
  | 'updated'
  | 'not-found'
  | 'conflict'
  | 'vanished-mid-update';
```

## See Also

[`AddHeuristicOptions`](AddHeuristicOptions.md) · [`HeuristicConflict`](HeuristicConflict.md) · [`HeuristicManager`](HeuristicManager.md) · [`HeuristicMatch`](HeuristicMatch.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/HeuristicManager.ts#L89`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/HeuristicManager.ts#L89)

<!-- END GENERATED -->
