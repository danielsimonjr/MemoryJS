[MemoryJS Reference](../../index.md) / [agent](index.md) / RecordOutcomeInput

# RecordOutcomeInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ToolAffordanceManager.ts:42`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ToolAffordanceManager.ts#L42)

**Usage**

```ts
interface RecordOutcomeInput
```

Input shape for `recordOutcome`. Subset of `ToolCallOutcome` — timestamp is manager-managed.

## Import

```ts
import type { RecordOutcomeInput } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RecordOutcomeInput
```

## Public Members

<a id="member-outcome"></a>
- `outcome: "failure" | "partial" | "success"` — *Unverified: no doc comment*
<a id="member-errormessage"></a>
- `errorMessage?: string` — *Unverified: no doc comment*
<a id="member-durationms"></a>
- `durationMs?: number` — *Unverified: no doc comment*

## See Also

[`SuggestToolOptions`](SuggestToolOptions.md) · [`ToolAffordanceManager`](ToolAffordanceManager.md) · [`ToolAffordanceManagerConfig`](ToolAffordanceManagerConfig.md) · [`ToolAffordanceStats`](ToolAffordanceStats.md) · [`ToolSuggestion`](ToolSuggestion.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ToolAffordanceManager.ts#L42`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ToolAffordanceManager.ts#L42)

<!-- END GENERATED -->
