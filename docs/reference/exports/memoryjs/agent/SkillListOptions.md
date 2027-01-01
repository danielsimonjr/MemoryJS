[MemoryJS Reference](../../index.md) / [agent](index.md) / SkillListOptions

# SkillListOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/skills/SkillManager.ts:73`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillManager.ts#L73)

**Usage**

```ts
interface SkillListOptions
```

Filters for SkillManager.list.

## Import

```ts
import type { SkillListOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SkillListOptions
```

## Public Members

<a id="member-kind"></a>
- `kind?: SkillKind` — Only skills of this kind.
<a id="member-domain"></a>
- `domain?: string` — Only skills whose `scope.domains` contains this domain (case-insensitive).
<a id="member-includeretired"></a>
- `includeRetired?: boolean` — Include retired skills (default false).

## See Also

[`AddSkillInput`](AddSkillInput.md) · [`SkillContextOptions`](SkillContextOptions.md) · [`SkillManager`](SkillManager.md) · [`SkillMatch`](SkillMatch.md) · [`SkillMatchOptions`](SkillMatchOptions.md) · [`SkillOutcome`](SkillOutcome.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/SkillManager.ts#L73`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillManager.ts#L73)

<!-- END GENERATED -->
