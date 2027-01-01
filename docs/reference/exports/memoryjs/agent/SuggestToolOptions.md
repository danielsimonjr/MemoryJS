[MemoryJS Reference](../../index.md) / [agent](index.md) / SuggestToolOptions

# SuggestToolOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ToolAffordanceManager.ts:57`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ToolAffordanceManager.ts#L57)

**Usage**

```ts
interface SuggestToolOptions
```

Options for `suggestTool`.

## Import

```ts
import type { SuggestToolOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SuggestToolOptions
```

## Public Members

<a id="member-limit"></a>
- `limit?: number` — Maximum candidates returned. Default 5.
<a id="member-minscore"></a>
- `minScore?: number` — Minimum success-rate-based score to include. Default 0.

## See Also

[`RecordOutcomeInput`](RecordOutcomeInput.md) · [`ToolAffordanceManager`](ToolAffordanceManager.md) · [`ToolAffordanceManagerConfig`](ToolAffordanceManagerConfig.md) · [`ToolAffordanceStats`](ToolAffordanceStats.md) · [`ToolSuggestion`](ToolSuggestion.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ToolAffordanceManager.ts#L57`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ToolAffordanceManager.ts#L57)

<!-- END GENERATED -->
