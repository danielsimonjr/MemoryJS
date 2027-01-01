[MemoryJS Reference](../../index.md) / [agent](index.md) / generateGuidance

# generateGuidance

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGuidance.ts:55`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGuidance.ts#L55)

**Usage**

```ts
generateGuidance(args)
```

Locate the active node, serialize local or full context, then generate or return attributes according to `options.guidanceMode`.

## Import

```ts
import { generateGuidance } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function generateGuidance(args: { graph: ProceduralGraph; lastAction: string | undefined; query: string; recentSteps: readonly PGTraceStep[]; options: GuidanceOptions; }): Promise<PGGuidanceResult>
```

## See Also

[`localizeForGuidance`](localizeForGuidance.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGuidance.ts#L55`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGuidance.ts#L55)

<!-- END GENERATED -->
