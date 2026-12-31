[MemoryJS Reference](../../index.md) / [agent](index.md) / DedupTier

# DedupTier

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/MemoryEngine.ts:72`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/MemoryEngine.ts#L72)

**Usage**

```ts
type DedupTier
```

Dedup check that matched a duplicate turn: exact, prefix, Jaccard or semantic.

## Import

```ts
import type { DedupTier } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type DedupTier = 'exact' | 'prefix' | 'jaccard' | 'semantic';
```

## See Also

[`AddTurnOptions`](AddTurnOptions.md) · [`AddTurnResult`](AddTurnResult.md) · [`DuplicateCheckResult`](DuplicateCheckResult.md) · [`MemoryEngine`](MemoryEngine.md) · [`MemoryEngineConfig`](MemoryEngineConfig.md) · [`MemoryEngineEventName`](MemoryEngineEventName.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/MemoryEngine.ts#L72`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/MemoryEngine.ts#L72)

<!-- END GENERATED -->
