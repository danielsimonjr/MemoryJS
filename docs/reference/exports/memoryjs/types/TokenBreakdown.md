[MemoryJS Reference](../../index.md) / [types](index.md) / TokenBreakdown

# TokenBreakdown

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:2408`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L2408)

**Usage**

```ts
interface TokenBreakdown
```

Token breakdown by memory type.

## Import

```ts
import type { TokenBreakdown } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface TokenBreakdown
```

## Public Members

<a id="member-working"></a>
- `working: number` — Tokens used by working memory
<a id="member-episodic"></a>
- `episodic: number` — Tokens used by episodic memory
<a id="member-semantic"></a>
- `semantic: number` — Tokens used by semantic memory
<a id="member-procedural"></a>
- `procedural: number` — Tokens used by procedural memory
<a id="member-mustinclude"></a>
- `mustInclude: number` — Tokens used by must-include entities

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L2408`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L2408)

<!-- END GENERATED -->
