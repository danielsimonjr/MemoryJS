[MemoryJS Reference](../../index.md) / [agent](index.md) / ToolSuggestion

# ToolSuggestion

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ToolAffordanceManager.ts:65`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ToolAffordanceManager.ts#L65)

**Usage**

```ts
interface ToolSuggestion
```

A single ranked suggestion from `suggestTool`.

## Import

```ts
import type { ToolSuggestion } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ToolSuggestion
```

## Public Members

<a id="member-toolname"></a>
- `toolName: string` — *Unverified: no doc comment*
<a id="member-score"></a>
- `score: number` — Combined score: success rate × recency factor in [0, 1].

## See Also

[`RecordOutcomeInput`](RecordOutcomeInput.md) · [`SuggestToolOptions`](SuggestToolOptions.md) · [`ToolAffordanceManager`](ToolAffordanceManager.md) · [`ToolAffordanceManagerConfig`](ToolAffordanceManagerConfig.md) · [`ToolAffordanceStats`](ToolAffordanceStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ToolAffordanceManager.ts#L65`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ToolAffordanceManager.ts#L65)

<!-- END GENERATED -->
