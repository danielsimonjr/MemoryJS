[MemoryJS Reference](../../index.md) / [agent](index.md) / Trajectory

# Trajectory

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ExperienceExtractor.ts:46`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ExperienceExtractor.ts#L46)

**Usage**

```ts
interface Trajectory
```

One recorded attempt at a task: its observations, actions, outcome and context.

## Import

```ts
import type { Trajectory } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface Trajectory
```

## Public Members

<a id="member-id"></a>
- `id: string` — *Unverified: no doc comment*
<a id="member-sessionid"></a>
- `sessionId: string` — *Unverified: no doc comment*
<a id="member-observations"></a>
- `observations: string[]` — *Unverified: no doc comment*
<a id="member-actions"></a>
- `actions: Action[]` — *Unverified: no doc comment*
<a id="member-outcome"></a>
- `outcome: Outcome` — *Unverified: no doc comment*
<a id="member-context"></a>
- `context: Record<string, unknown>` — *Unverified: no doc comment*
<a id="member-timestamp"></a>
- `timestamp: string` — *Unverified: no doc comment*

## See Also

[`Action`](Action.md) · [`ClusterMethod`](ClusterMethod.md) · [`DecisionRule`](DecisionRule.md) · [`Experience`](Experience.md) · [`ExperienceExtractor`](ExperienceExtractor.md) · [`ExperienceExtractorConfig`](ExperienceExtractorConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ExperienceExtractor.ts#L46`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ExperienceExtractor.ts#L46)

<!-- END GENERATED -->
