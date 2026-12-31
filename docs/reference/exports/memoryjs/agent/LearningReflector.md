[MemoryJS Reference](../../index.md) / [agent](index.md) / LearningReflector

# LearningReflector

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/learning/LearningReflector.ts:108`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LearningReflector.ts#L108)

**Usage**

```ts
new LearningReflector(reflections, traces, options?)
```

Writes one learning reflection per round.

## Import

```ts
import { LearningReflector } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class LearningReflector
new LearningReflector(reflections: AgentReflectionManager, traces: LearningTrace, options?: LearningReflectorOptions): LearningReflector
```

## Public Members

<a id="member-reflect"></a>
- `reflect(input: ReflectInput): Promise<ReflectResult>` — Reflect on one round and write its reflection.

## Examples

**In[1]:=**
```ts
const reflector = new LearningReflector(agentReflections, traces);
const { reflectionId, keyInsights } = await reflector.reflect({ traceId, round, children, mergeNotes });
```
*Not executed during generation.*

## See Also

[`LearningReflectorOptions`](LearningReflectorOptions.md) · [`MAX_KEY_INSIGHTS`](MAX_KEY_INSIGHTS.md) · [`ReflectChild`](ReflectChild.md) · [`ReflectInput`](ReflectInput.md) · [`ReflectResult`](ReflectResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/LearningReflector.ts#L108`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LearningReflector.ts#L108)

<!-- END GENERATED -->
