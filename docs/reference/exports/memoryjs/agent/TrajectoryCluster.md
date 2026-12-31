[MemoryJS Reference](../../index.md) / [agent](index.md) / TrajectoryCluster

# TrajectoryCluster

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ExperienceExtractor.ts:103`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ExperienceExtractor.ts#L103)

**Usage**

```ts
interface TrajectoryCluster
```

Group of similar trajectories that `clusterTrajectories` returns.

## Import

```ts
import type { TrajectoryCluster } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface TrajectoryCluster
```

## Public Members

<a id="member-id"></a>
- `id: string` — *Unverified: no doc comment*
<a id="member-method"></a>
- `method: ClusterMethod` — *Unverified: no doc comment*
<a id="member-trajectories"></a>
- `trajectories: Trajectory[]` — *Unverified: no doc comment*
<a id="member-cohesion"></a>
- `cohesion: number` — Average pairwise similarity within the cluster, 0..1.

## See Also

[`Action`](Action.md) · [`ClusterMethod`](ClusterMethod.md) · [`DecisionRule`](DecisionRule.md) · [`Experience`](Experience.md) · [`ExperienceExtractor`](ExperienceExtractor.md) · [`ExperienceExtractorConfig`](ExperienceExtractorConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ExperienceExtractor.ts#L103`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ExperienceExtractor.ts#L103)

<!-- END GENERATED -->
