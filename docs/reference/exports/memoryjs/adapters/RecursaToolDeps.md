[MemoryJS Reference](../../index.md) / [adapters](index.md) / RecursaToolDeps

# RecursaToolDeps

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/adapters/RecursaToolAdapter.ts:83`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/RecursaToolAdapter.ts#L83)

**Usage**

```ts
interface RecursaToolDeps
```

Dependencies of createRecursaTools. Every field is optional.

## Import

```ts
import type { RecursaToolDeps } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RecursaToolDeps
```

## Public Members

<a id="member-solver"></a>
- `solver?: LearningSolver` — Solver for the in-process `merge` validation. Without it, `merge` returns `solver_required`.
<a id="member-judge"></a>
- `judge?: RubricJudge` — Judge for `eval.run` and learning. Default: `DeterministicJudge`.
<a id="member-llmprovider"></a>
- `llmProvider?: PGCompletionProvider` — Optional LLM for diagnosis and editing (deterministic fallbacks when absent).
<a id="member-interactionlog"></a>
- `interactionLog?: InteractionLog` — Interaction log for the `log.*` tools. Without it those tools return `not_configured`.
<a id="member-publishdir"></a>
- `publishDir?: string` — Directory SKILL.md files are published to. Required by the skills tools (else `not_configured`); their optional `dir` argument must be a relative subpath strictly below it (else `invalid_args`).
<a id="member-maxbytes"></a>
- `maxBytes?: number` — Byte budget of a bounded result: an integer of at least 64 (else the factory throws `RangeError`). Default 65536.

## See Also

[`createRecursaTools`](createRecursaTools.md) · [`RecursaToolDescriptor`](RecursaToolDescriptor.md) · [`RecursaToolSet`](RecursaToolSet.md) · [`AmrToolDeps`](AmrToolDeps.md) · [`AmrToolDescriptor`](AmrToolDescriptor.md) · [`AmrToolResult`](AmrToolResult.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/RecursaToolAdapter.ts#L83`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/RecursaToolAdapter.ts#L83)

<!-- END GENERATED -->
