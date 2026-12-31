[MemoryJS Reference](../../index.md) / [agent](index.md) / SkillPatch

# SkillPatch

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/skills/SkillManager.ts:68`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/skills/SkillManager.ts#L68)

**Usage**

```ts
type SkillPatch
```

Mutable fields accepted by {@link SkillManager.update}.

## Import

```ts
import type { SkillPatch } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type SkillPatch = Partial<
  Pick<SkillRecord, 'name' | 'description' | 'kind' | 'scope' | 'uncertainty' | 'body' | 'resources' | 'sources' | 'extra' | 'lineage'>
>;
```

## See Also

[`AddSkillInput`](AddSkillInput.md) · [`SkillContextOptions`](SkillContextOptions.md) · [`SkillListOptions`](SkillListOptions.md) · [`SkillManager`](SkillManager.md) · [`SkillMatch`](SkillMatch.md) · [`SkillMatchOptions`](SkillMatchOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/SkillManager.ts#L68`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/skills/SkillManager.ts#L68)

<!-- END GENERATED -->
