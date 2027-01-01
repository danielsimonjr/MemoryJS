[MemoryJS Reference](../../index.md) / [types](index.md) / DistilledLesson

# DistilledLesson

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:2208`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L2208)

**Usage**

```ts
interface DistilledLesson
```

A lesson distilled from a failure session's causal chain.

## Import

```ts
import type { DistilledLesson } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface DistilledLesson
```

## Public Members

<a id="member-failuredescription"></a>
- `failureDescription: string` — Human-readable description of the failure
<a id="member-causechain"></a>
- `causeChain: string[]` — Ordered list of entity names forming the causal chain
<a id="member-lesson"></a>
- `lesson: string` — Actionable lesson derived from the failure
<a id="member-confidence"></a>
- `confidence: number` — Confidence score for this lesson (0-1)
<a id="member-sourcesessionid"></a>
- `sourceSessionId: string` — ID of the source session
<a id="member-sourceepisodes"></a>
- `sourceEpisodes: string[]` — Names of episode entities used to derive this lesson

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L2208`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L2208)

<!-- END GENERATED -->
