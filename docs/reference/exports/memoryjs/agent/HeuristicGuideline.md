[MemoryJS Reference](../../index.md) / [agent](index.md) / HeuristicGuideline

# HeuristicGuideline

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ExperienceExtractor.ts:74`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ExperienceExtractor.ts#L74)

**Usage**

```ts
interface HeuristicGuideline
```

Template pattern that `abstractPattern` finds across trajectories. `variables` holds the parts that change between occurrences.

## Import

```ts
import type { HeuristicGuideline } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface HeuristicGuideline
```

## Public Members

<a id="member-pattern"></a>
- `pattern: string` — *Unverified: no doc comment*
<a id="member-variables"></a>
- `variables: string[]` — *Unverified: no doc comment*
<a id="member-occurrences"></a>
- `occurrences: number` — *Unverified: no doc comment*
<a id="member-sourcetrajectoryids"></a>
- `sourceTrajectoryIds: string[]` — Trajectory IDs that exhibited this pattern.

## See Also

[`Action`](Action.md) · [`ClusterMethod`](ClusterMethod.md) · [`DecisionRule`](DecisionRule.md) · [`Experience`](Experience.md) · [`ExperienceExtractor`](ExperienceExtractor.md) · [`ExperienceExtractorConfig`](ExperienceExtractorConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ExperienceExtractor.ts#L74`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ExperienceExtractor.ts#L74)

<!-- END GENERATED -->
