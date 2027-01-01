[MemoryJS Reference](../../index.md) / [agent](index.md) / readConfinedSkillFile

# readConfinedSkillFile

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/skills/skillTreeFs.ts:120`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/skillTreeFs.ts#L120)

**Usage**

```ts
readConfinedSkillFile(root, filePath)
```

Read `<root>/<id>/SKILL.md` only when it is a regular file (not a symlink) whose real path lies inside the real path of `root`.

## Import

```ts
import { readConfinedSkillFile } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** root - Absolute tree root.
- **Param:** filePath - Absolute SKILL.md path under `root`.
- **Returns:** The text, or why it was refused.

### TypeScript signatures

```ts
function readConfinedSkillFile(root: string, filePath: string): Promise<ConfinedRead>
```

## See Also

[`ConfinedRead`](ConfinedRead.md) · [`recoverPublishedTree`](recoverPublishedTree.md) · [`removeBestEffort`](removeBestEffort.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/skillTreeFs.ts#L120`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/skillTreeFs.ts#L120)

<!-- END GENERATED -->
