[MemoryJS Reference](../../index.md) / [agent](index.md) / ToolAffordanceManagerConfig

# ToolAffordanceManagerConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ToolAffordanceManager.ts:34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ToolAffordanceManager.ts#L34)

**Usage**

```ts
interface ToolAffordanceManagerConfig
```

Configuration for `ToolAffordanceManager`.

## Import

```ts
import type { ToolAffordanceManagerConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ToolAffordanceManagerConfig
```

## Public Members

<a id="member-rollingwindowsize"></a>
- `rollingWindowSize?: number` — Cap on stored outcomes per tool. Older outcomes are dropped. Default 100.
<a id="member-topfailuremodes"></a>
- `topFailureModes?: number` — Top-N failure modes surfaced on `commonFailureModes`. Default 5.

## See Also

[`RecordOutcomeInput`](RecordOutcomeInput.md) · [`SuggestToolOptions`](SuggestToolOptions.md) · [`ToolAffordanceManager`](ToolAffordanceManager.md) · [`ToolAffordanceStats`](ToolAffordanceStats.md) · [`ToolSuggestion`](ToolSuggestion.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ToolAffordanceManager.ts#L34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ToolAffordanceManager.ts#L34)

<!-- END GENERATED -->
