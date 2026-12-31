[MemoryJS Reference](../../index.md) / [agent](index.md) / GenerateTasksInput

# GenerateTasksInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/bootstrap/PracticeTaskGenerator.ts:48`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/PracticeTaskGenerator.ts#L48)

**Usage**

```ts
interface GenerateTasksInput
```

Input of PracticeTaskGenerator.generate.

## Import

```ts
import type { GenerateTasksInput } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface GenerateTasksInput
```

## Public Members

<a id="member-nodes"></a>
- `nodes: NavigationNodeRecord[]` — Navigation nodes (leaves are used).
<a id="member-sources"></a>
- `sources: readonly TaskSourceLike[]` — Corpus sources (metadata used for enumerate tasks).
<a id="member-count"></a>
- `count?: number` — Maximum number of tasks (default 12).
<a id="member-guidance"></a>
- `guidance?: string` — Preferences, example rubrics or known failure modes; used by the LLM path only.
<a id="member-llmprovider"></a>
- `llmProvider?: PGCompletionProvider` — Optional LLM that proposes tasks.
<a id="member-signal"></a>
- `signal?: AbortSignal` — Optional abort signal.

## See Also

[`DEFAULT_TASK_COUNT`](DEFAULT_TASK_COUNT.md) · [`GeneratedTasks`](GeneratedTasks.md) · [`PracticeTaskGenerator`](PracticeTaskGenerator.md) · [`PracticeTaskGeneratorDeps`](PracticeTaskGeneratorDeps.md) · [`TaskSourceLike`](TaskSourceLike.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/PracticeTaskGenerator.ts#L48`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/PracticeTaskGenerator.ts#L48)

<!-- END GENERATED -->
