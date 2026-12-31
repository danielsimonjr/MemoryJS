[MemoryJS Reference](../../index.md) / [agent](index.md) / ConfinedRead

# ConfinedRead

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/skills/skillTreeFs.ts:108`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/skills/skillTreeFs.ts#L108)

**Usage**

```ts
type ConfinedRead
```

Outcome of {@link readConfinedSkillFile}.

## Import

```ts
import type { ConfinedRead } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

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
- Source [`src/agent/skills/skillTreeFs.ts#L108`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/skills/skillTreeFs.ts#L108)

<!-- END GENERATED -->
