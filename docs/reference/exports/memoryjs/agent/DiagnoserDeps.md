[MemoryJS Reference](../../index.md) / [agent](index.md) / DiagnoserDeps

# DiagnoserDeps

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/Diagnoser.ts:62`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/Diagnoser.ts#L62)

**Usage**

```ts
interface DiagnoserDeps
```

Dependencies of Diagnoser. All optional; missing ones disable that evidence source.

## Import

```ts
import type { DiagnoserDeps } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface DiagnoserDeps
```

## Public Members

<a id="member-failuremanager"></a>
- `failureManager?: (Pick<FailureManager, "record"> & Partial<Pick<FailureManager, "recordMany">>)` — Receives one failure record per task per round for `missing-knowledge` / `wrong-behaviour`.
<a id="member-reflections"></a>
- `reflections?: Pick<AgentReflectionManager, "getRelevantForSession">` — Supplies earlier reflections for the session.
<a id="member-interactionlog"></a>
- `interactionLog?: Pick<InteractionLog, "select">` — Supplies trace excerpts for the solver addresses.
<a id="member-llmprovider"></a>
- `llmProvider?: PGCompletionProvider` — Optional LLM used for the diagnosis; the deterministic fallback runs when absent.

## See Also

[`DiagnoseItem`](DiagnoseItem.md) · [`DiagnoseOptions`](DiagnoseOptions.md) · [`Diagnoser`](Diagnoser.md) · [`FailureDedupStore`](FailureDedupStore.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/Diagnoser.ts#L62`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/Diagnoser.ts#L62)

<!-- END GENERATED -->
