[MemoryJS Reference](../../index.md) / [agent](index.md) / SkillSimilarityProvider

# SkillSimilarityProvider

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/skills/SkillManager.ts:114`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillManager.ts#L114)

**Usage**

```ts
interface SkillSimilarityProvider
```

Minimal similarity surface used for the semantic half of `match`. `SemanticSearch.calculateSimilarity` satisfies it.

## Import

```ts
import type { SkillSimilarityProvider } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SkillSimilarityProvider
```

## Public Members

<a id="member-calculatesimilarity"></a>
- `calculateSimilarity(a: string, b: string): Promise<number>` — Cosine-like similarity of two texts, expected in [0, 1].

## See Also

[`AddSkillInput`](AddSkillInput.md) · [`SkillContextOptions`](SkillContextOptions.md) · [`SkillListOptions`](SkillListOptions.md) · [`SkillManager`](SkillManager.md) · [`SkillMatch`](SkillMatch.md) · [`SkillMatchOptions`](SkillMatchOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/SkillManager.ts#L114`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillManager.ts#L114)

<!-- END GENERATED -->
