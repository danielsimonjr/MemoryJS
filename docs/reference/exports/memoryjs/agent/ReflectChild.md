[MemoryJS Reference](../../index.md) / [agent](index.md) / ReflectChild

# ReflectChild

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/LearningReflector.ts:30`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LearningReflector.ts#L30)

**Usage**

```ts
interface ReflectChild
```

One child's outcome, as the reflector reads it.

## Import

```ts
import type { ReflectChild } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ReflectChild
```

## Public Members

<a id="member-traceid"></a>
- `traceId: string` — Child trace id (evidence when the trace exists).
<a id="member-label"></a>
- `label: string` — Subset label.
<a id="member-improved"></a>
- `improved: boolean` — Whether the child improved.
<a id="member-before"></a>
- `before: EvalMetrics` — Child metrics before its run.
<a id="member-after"></a>
- `after: EvalMetrics` — Child metrics after its run.
<a id="member-conflicts"></a>
- `conflicts?: string[]` — Conflicting edits seen in the merge, if any.
<a id="member-noisycount"></a>
- `noisyCount?: number` — Tasks with noisy feedback in this subset, if counted.

## See Also

[`LearningReflector`](LearningReflector.md) · [`LearningReflectorOptions`](LearningReflectorOptions.md) · [`MAX_KEY_INSIGHTS`](MAX_KEY_INSIGHTS.md) · [`ReflectInput`](ReflectInput.md) · [`ReflectResult`](ReflectResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/LearningReflector.ts#L30`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LearningReflector.ts#L30)

<!-- END GENERATED -->
