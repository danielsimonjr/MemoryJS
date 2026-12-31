[MemoryJS Reference](../../index.md) / [agent](index.md) / removeBestEffort

# removeBestEffort

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/skills/skillTreeFs.ts:99`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/skills/skillTreeFs.ts#L99)

**Usage**

```ts
removeBestEffort(path)
```

`fs.rm -rf` that ignores failures (EBUSY on Windows, already gone, ...).

## Import

```ts
import { removeBestEffort } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function removeBestEffort(path: string): Promise<void>
```

## See Also

[`ConfinedRead`](ConfinedRead.md) · [`readConfinedSkillFile`](readConfinedSkillFile.md) · [`recoverPublishedTree`](recoverPublishedTree.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/skillTreeFs.ts#L99`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/skills/skillTreeFs.ts#L99)

<!-- END GENERATED -->
