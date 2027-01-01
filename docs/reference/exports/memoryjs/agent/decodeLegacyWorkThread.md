[MemoryJS Reference](../../index.md) / [agent](index.md) / decodeLegacyWorkThread

# decodeLegacyWorkThread

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/WorkThreadManager.ts:876`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/WorkThreadManager.ts#L876)

**Usage**

```ts
decodeLegacyWorkThread(id, observations)
```

Pure decoder for the legacy single-JSON-observation thread shape (`JSON.stringify({ title, status, … })` in `observations[0]`).

## Import

```ts
import { decodeLegacyWorkThread } from '@danielsimonjr/memoryjs';
```

## Details

- **Deprecated:** Legacy decoder — kept for reading pre-decomposition entities. `WorkThreadManager.load()` auto-migrates such entities; new code should go through `WorkThreadManager`.

### TypeScript signatures

```ts
function decodeLegacyWorkThread(id: string, observations: string[]): WorkThread | null
```

## See Also

[`BLOCKED_BY_RELATION`](BLOCKED_BY_RELATION.md) · [`CHILD_OF_RELATION`](CHILD_OF_RELATION.md) · [`CreateWorkThreadOptions`](CreateWorkThreadOptions.md) · [`migrateLegacyWorkThreads`](migrateLegacyWorkThreads.md) · [`WORK_THREAD_ENTITY_TYPE`](WORK_THREAD_ENTITY_TYPE.md) · [`WorkThread`](WorkThread.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/WorkThreadManager.ts#L876`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/WorkThreadManager.ts#L876)

<!-- END GENERATED -->
