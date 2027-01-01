[MemoryJS Reference](../../index.md) / [agent](index.md) / AgentMemoryConfig

# AgentMemoryConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/AgentMemoryConfig.ts:24`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/AgentMemoryConfig.ts#L24)

**Usage**

```ts
interface AgentMemoryConfig
```

All sub-configurations are optional — defaults applied by each component.

## Import

```ts
import type { AgentMemoryConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AgentMemoryConfig
```

## Public Members

<a id="member-workingmemory"></a>
- `workingMemory?: WorkingMemoryConfig` — *Unverified: no doc comment*
<a id="member-session"></a>
- `session?: SessionConfig` — *Unverified: no doc comment*
<a id="member-episodic"></a>
- `episodic?: EpisodicMemoryConfig` — *Unverified: no doc comment*
<a id="member-consolidation"></a>
- `consolidation?: ConsolidationPipelineConfig` — *Unverified: no doc comment*
<a id="member-summarization"></a>
- `summarization?: SummarizationConfig` — *Unverified: no doc comment*
<a id="member-decay"></a>
- `decay?: DecayEngineConfig` — *Unverified: no doc comment*
<a id="member-decayscheduler"></a>
- `decayScheduler?: DecaySchedulerConfig` — *Unverified: no doc comment*
<a id="member-salience"></a>
- `salience?: SalienceEngineConfig` — *Unverified: no doc comment*
<a id="member-contextwindow"></a>
- `contextWindow?: ContextWindowManagerConfig` — *Unverified: no doc comment*
<a id="member-formatter"></a>
- `formatter?: MemoryFormatterConfig` — *Unverified: no doc comment*
<a id="member-multiagent"></a>
- `multiAgent?: MultiAgentConfig` — *Unverified: no doc comment*
<a id="member-conflictresolver"></a>
- `conflictResolver?: ConflictResolverConfig` — *Unverified: no doc comment*
<a id="member-collaborativesynthesis"></a>
- `collaborativeSynthesis?: CollaborativeSynthesisConfig` — Collaborative synthesis configuration
<a id="member-graphtraversal"></a>
- `graphTraversal?: GraphTraversal` — GraphTraversal instance to use for collaborative synthesis. When provided, `synthesizeCollaborativeContext` on AgentMemoryManager will use this traversal instead of requiring one to be passed directly.
<a id="member-profile"></a>
- `profile?: ProfileManagerConfig` — Profile manager configuration
<a id="member-wakeup"></a>
- `wakeUp?: { defaultMaxL0Tokens?: number; defaultMaxL1Tokens?: number; }` — Wake-up context configuration
<a id="member-enableautodecay"></a>
- `enableAutoDecay?: boolean` — Enable automatic decay scheduling
<a id="member-enablemultiagent"></a>
- `enableMultiAgent?: boolean` — *Unverified: no doc comment*
<a id="member-defaultagentid"></a>
- `defaultAgentId?: string` — *Unverified: no doc comment*

## See Also

[`loadConfigFromEnv`](loadConfigFromEnv.md) · [`mergeConfig`](mergeConfig.md) · [`validateConfig`](validateConfig.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/AgentMemoryConfig.ts#L24`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/AgentMemoryConfig.ts#L24)

<!-- END GENERATED -->
