[MemoryJS Reference](../../index.md) / [types](index.md) / RuleEvaluationResult

# RuleEvaluationResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:2347`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L2347)

**Usage**

```ts
interface RuleEvaluationResult
```

Result of rule evaluation.

## Import

```ts
import type { RuleEvaluationResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface RuleEvaluationResult
```

## Public Members

<a id="member-passed"></a>
- `passed: boolean` — Whether all conditions passed
<a id="member-details"></a>
- `details: Record<string, boolean>` — Per-condition results

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L2347`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L2347)

<!-- END GENERATED -->
