[MemoryJS Reference](../../index.md) / [agent](index.md) / Rule

# Rule

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ExperienceExtractor.ts:59`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ExperienceExtractor.ts#L59)

**Usage**

```ts
interface Rule
```

Condition-action rule that `extractFromContrastivePairs` derives from successful and failed trajectories.

## Import

```ts
import type { Rule } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface Rule
```

## Public Members

<a id="member-condition"></a>
- `condition: string` — When this rule applies (textual condition).
<a id="member-action"></a>
- `action: string` — What to do when the condition holds.
<a id="member-confidence"></a>
- `confidence: number` — *Unverified: no doc comment*
<a id="member-supportcount"></a>
- `supportCount: number` — Trajectories that support this rule.
<a id="member-contracount"></a>
- `contraCount: number` — Trajectories that contradict this rule.

## See Also

[`Action`](Action.md) · [`ClusterMethod`](ClusterMethod.md) · [`DecisionRule`](DecisionRule.md) · [`Experience`](Experience.md) · [`ExperienceExtractor`](ExperienceExtractor.md) · [`ExperienceExtractorConfig`](ExperienceExtractorConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ExperienceExtractor.ts#L59`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ExperienceExtractor.ts#L59)

<!-- END GENERATED -->
