[MemoryJS Reference](../../index.md) / [agent](index.md) / Experience

# Experience

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ExperienceExtractor.ts:119`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ExperienceExtractor.ts#L119)

**Usage**

```ts
interface Experience
```

Transferable lesson that `synthesizeExperience` produces from a trajectory cluster.

## Import

```ts
import type { Experience } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface Experience
```

## Public Members

<a id="member-id"></a>
- `id: string` — *Unverified: no doc comment*
<a id="member-type"></a>
- `type: ExperienceType` — *Unverified: no doc comment*
<a id="member-content"></a>
- `content: string` — *Unverified: no doc comment*
<a id="member-applicability"></a>
- `applicability: string[]` — Task types this applies to.
<a id="member-confidence"></a>
- `confidence: number` — *Unverified: no doc comment*
<a id="member-sourcetrajectories"></a>
- `sourceTrajectories: string[]` — Trajectory IDs that produced this experience.
<a id="member-createdat"></a>
- `createdAt: string` — *Unverified: no doc comment*

## See Also

[`Action`](Action.md) · [`ClusterMethod`](ClusterMethod.md) · [`DecisionRule`](DecisionRule.md) · [`ExperienceExtractor`](ExperienceExtractor.md) · [`ExperienceExtractorConfig`](ExperienceExtractorConfig.md) · [`ExperienceType`](ExperienceType.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ExperienceExtractor.ts#L119`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ExperienceExtractor.ts#L119)

<!-- END GENERATED -->
