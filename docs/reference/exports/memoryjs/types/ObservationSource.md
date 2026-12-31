[MemoryJS Reference](../../index.md) / [types](index.md) / ObservationSource

# ObservationSource

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:400`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L400)

**Usage**

```ts
interface ObservationSource
```

Source tracking for observation provenance.

## Import

```ts
import type { ObservationSource } from '@danielsimonjr/memoryjs';
```

## Details

- Tracks how an observation was acquired: - user_input: Directly from user conversation - agent_inference: Derived by agent reasoning - external_api: Retrieved from external service - consolidation: Created by summarizing other observations

## TypeScript Signatures

```ts
interface ObservationSource
```

## Public Members

<a id="member-type"></a>
- `type: "user_input" | "agent_inference" | "external_api" | "consolidation"` — How the observation was acquired
<a id="member-agentid"></a>
- `agentId?: string` — Agent that created this observation
<a id="member-sessionid"></a>
- `sessionId?: string` — Session during which observation was created
<a id="member-rawinput"></a>
- `rawInput?: string` — Original user input if transformed

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L400`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L400)

<!-- END GENERATED -->
