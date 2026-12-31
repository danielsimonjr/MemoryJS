[MemoryJS Reference](../../index.md) / [agent](index.md) / DiagnoserDeps

# DiagnoserDeps

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/Diagnoser.ts:62`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/Diagnoser.ts#L62)

**Usage**

```ts
interface DiagnoserDeps
```

Dependencies of {@link Diagnoser}. All optional; missing ones disable that evidence source.

## Import

```ts
import type { DiagnoserDeps } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface DiagnoserDeps
```

## Public Members

<a id="member-failuremanager"></a>
- `failureManager?: Pick<FailureManager, "record"> & Partial<Pick<FailureManager, "recordMany">>` — Receives one failure record per task per round for `missing-knowledge` / `wrong-behaviour`.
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
- Source [`src/agent/learning/Diagnoser.ts#L62`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/Diagnoser.ts#L62)

<!-- END GENERATED -->
