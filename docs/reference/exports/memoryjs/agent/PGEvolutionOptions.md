[MemoryJS Reference](../../index.md) / [agent](index.md) / PGEvolutionOptions

# PGEvolutionOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphEvolution.ts:79`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphEvolution.ts#L79)

**Usage**

```ts
interface PGEvolutionOptions
```

Settings for one ProceduralGraphEvolution.run call: the graph, the task sets, the round and token limits, and the cycle policy.

## Import

```ts
import type { PGEvolutionOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface PGEvolutionOptions
```

## Public Members

<a id="member-graphid"></a>
- `graphId: string` — *Unverified: no doc comment*
<a id="member-mode"></a>
- `mode: PGConstructionMode` — *Unverified: no doc comment*
<a id="member-trainingtasks"></a>
- `trainingTasks: readonly PGTask[]` — *Unverified: no doc comment*
<a id="member-validationtasks"></a>
- `validationTasks: readonly PGTask[]` — *Unverified: no doc comment*
<a id="member-batchsize"></a>
- `batchSize: number` — *Unverified: no doc comment*
<a id="member-maxrounds"></a>
- `maxRounds: number` — *Unverified: no doc comment*
<a id="member-maxtokens"></a>
- `maxTokens: number` — *Unverified: no doc comment*
<a id="member-cyclepolicy"></a>
- `cyclePolicy: PGCyclePolicy` — *Unverified: no doc comment*
<a id="member-papercompatible"></a>
- `paperCompatible: boolean` — *Unverified: no doc comment*
<a id="member-enforcetoolcatalog"></a>
- `enforceToolCatalog?: boolean` — *Unverified: no doc comment*
<a id="member-successthreshold"></a>
- `successThreshold?: number` — *Unverified: no doc comment*
<a id="member-toolcatalog"></a>
- `toolCatalog: readonly string[]` — *Unverified: no doc comment*
<a id="member-taskdescription"></a>
- `taskDescription: string` — *Unverified: no doc comment*
<a id="member-concurrency"></a>
- `concurrency?: number` — *Unverified: no doc comment*
<a id="member-taskfailurepolicy"></a>
- `taskFailurePolicy: "fail-round" | "score-zero"` — *Unverified: no doc comment*
<a id="member-rejectionmemory"></a>
- `rejectionMemory?: { maxRecords: number; maxChars: number; }` — *Unverified: no doc comment*
<a id="member-manifestextras"></a>
- `manifestExtras?: Record<string, unknown>` — *Unverified: no doc comment*
<a id="member-signal"></a>
- `signal?: AbortSignal` — *Unverified: no doc comment*
<a id="member-sessionoptions"></a>
- `sessionOptions?: Partial<PGSessionOptions>` — *Unverified: no doc comment*
<a id="member-maxwallclockms"></a>
- `maxWallClockMs?: number` — Wall-clock budget for the whole run (feature plan 8.6). Checked before each round; an in-flight round always completes and is recorded. Use `signal` for hard cancellation.

## See Also

[`PGEvolutionDependencies`](PGEvolutionDependencies.md) · [`PGEvolutionResult`](PGEvolutionResult.md) · [`PGEvolutionStopReason`](PGEvolutionStopReason.md) · [`ProceduralGraphEvolution`](ProceduralGraphEvolution.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphEvolution.ts#L79`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphEvolution.ts#L79)

<!-- END GENERATED -->
