[MemoryJS Reference](../../index.md) / [agent](index.md) / FailureDistillation

# FailureDistillation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/FailureDistillation.ts:63`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/FailureDistillation.ts#L63)

**Usage**

```ts
new FailureDistillation(storage, config?)
```

Distills lessons from failure sessions by tracing causal chains in episodic memory.

## Import

```ts
import { FailureDistillation } from '@danielsimonjr/memoryjs';
```

## Details

- The distillation process: 1. Loads the session and verifies it has a 'failure' outcome. 2. Retrieves all episodic memories (episodes) for the session. 3. For each episode, traces backward through CAUSED_BY relations to build a cause chain. 4. Generates a lesson with confidence = 0.5 + 0.1 * chainLength (capped at 0.9). 5. Persists lessons above `minLessonConfidence` as procedural memory entities.

### TypeScript signatures

```ts
class FailureDistillation
new FailureDistillation(storage: IGraphStorage, config?: FailureDistillationConfig): FailureDistillation
```

## Public Members

<a id="member-distillfromsession"></a>
- `distillFromSession(sessionId: string): Promise<FailureDistillationResult>` — Distill lessons from a session. Returns zero lessons if the session does not exist, is not a session entity, or its outcome is not 'failure'. This is intentional: non-failure sessions should not produce lessons.

## Examples

**In[1]:=**
```ts
const fd = new FailureDistillation(storage);
const result = await fd.distillFromSession('session_123');
console.log(`Created ${result.createdEntities.length} lesson entities`);
```
*Not executed during generation.*

## See Also

[`FailureDistillationConfig`](FailureDistillationConfig.md) · [`FailureDistillationResult`](FailureDistillationResult.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/FailureDistillation.ts#L63`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/FailureDistillation.ts#L63)

<!-- END GENERATED -->
