[MemoryJS Reference](../../index.md) / [agent](index.md) / ConfinedRead

# ConfinedRead

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/skills/skillTreeFs.ts:108`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/skillTreeFs.ts#L108)

**Usage**

```ts
type ConfinedRead
```

Outcome of readConfinedSkillFile.

## Import

```ts
import type { ConfinedRead } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type ConfinedRead =
  | { ok: true; text: string }
  | { ok: false; reason: 'missing' | 'not-regular' | 'outside-tree' };
```

## See Also

[`readConfinedSkillFile`](readConfinedSkillFile.md) · [`recoverPublishedTree`](recoverPublishedTree.md) · [`removeBestEffort`](removeBestEffort.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/skillTreeFs.ts#L108`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/skillTreeFs.ts#L108)

<!-- END GENERATED -->
