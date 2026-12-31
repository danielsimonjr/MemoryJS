[MemoryJS Reference](../../index.md) / [agent](index.md) / PracticeTaskGenerator

# PracticeTaskGenerator

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/bootstrap/PracticeTaskGenerator.ts:124`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/PracticeTaskGenerator.ts#L124)

**Usage**

```ts
new PracticeTaskGenerator(deps)
```

Generates practice tasks and persists them.

## Import

```ts
import { PracticeTaskGenerator } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class PracticeTaskGenerator
new PracticeTaskGenerator(deps: PracticeTaskGeneratorDeps): PracticeTaskGenerator
```

## Public Members

<a id="member-generate"></a>
- `generate(input: GenerateTasksInput): Promise<GeneratedTasks>` — Generate tasks from the nodes and sources, persist them and audit their rubrics.  Template task ids are derived from their content, so generating twice over the same material stores each task once.

## Examples

**In[1]:=**
```ts
const gen = new PracticeTaskGenerator({ storage });
const { tasks, audit } = await gen.generate({ nodes, sources, count: 6 });
```
*Not executed during generation.*

## See Also

[`DEFAULT_TASK_COUNT`](DEFAULT_TASK_COUNT.md) · [`GeneratedTasks`](GeneratedTasks.md) · [`GenerateTasksInput`](GenerateTasksInput.md) · [`PracticeTaskGeneratorDeps`](PracticeTaskGeneratorDeps.md) · [`TaskSourceLike`](TaskSourceLike.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/PracticeTaskGenerator.ts#L124`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/PracticeTaskGenerator.ts#L124)

<!-- END GENERATED -->
