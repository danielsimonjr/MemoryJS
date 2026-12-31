[MemoryJS Reference](../../index.md) / [agent](index.md) / recoverPublishedTree

# recoverPublishedTree

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/skills/skillTreeFs.ts:82`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/skillTreeFs.ts#L82)

**Usage**

```ts
recoverPublishedTree(target)
```

Recover from an interrupted publish and sweep its leftovers.

## Import

```ts
import { recoverPublishedTree } from '@danielsimonjr/memoryjs';
```

## Details

- When `target` is missing but a `<target>.old-*` sibling exists (the swap moved the old tree aside, then both the new rename and the rollback failed), the newest such sibling is renamed back to `target`. Remaining `<target>.tmp-*` and `<target>.old-*` siblings are removed (best-effort).
- **Param:** target - Absolute path of the published tree.

### TypeScript signatures

```ts
function recoverPublishedTree(target: string): Promise<void>
```

## See Also

[`ConfinedRead`](ConfinedRead.md) · [`readConfinedSkillFile`](readConfinedSkillFile.md) · [`removeBestEffort`](removeBestEffort.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/skillTreeFs.ts#L82`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/skillTreeFs.ts#L82)

<!-- END GENERATED -->
