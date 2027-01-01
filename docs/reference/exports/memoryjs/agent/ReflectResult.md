[MemoryJS Reference](../../index.md) / [agent](index.md) / ReflectResult

# ReflectResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/LearningReflector.ts:62`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LearningReflector.ts#L62)

**Usage**

```ts
interface ReflectResult
```

Result of LearningReflector.reflect.

## Import

```ts
import type { ReflectResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ReflectResult
```

## Public Members

<a id="member-reflectionid"></a>
- `reflectionId: string` — Id of the reflection written.
<a id="member-keyinsights"></a>
- `keyInsights: string[]` — Key insights stored (at most MAX_KEY_INSIGHTS).
<a id="member-improvedshare"></a>
- `improvedShare: number` — Share of children that improved, in [0, 1].
<a id="member-skippedevidence"></a>
- `skippedEvidence: string[]` — Child trace ids that do not exist, skipped as evidence.
<a id="member-summary"></a>
- `summary: string` — Summary text stored on the reflection.
<a id="member-preferredstrategy"></a>
- `preferredStrategy?: string` — Strategy the next `auto` split should prefer on a tie, when one is derived.

## See Also

[`LearningReflector`](LearningReflector.md) · [`LearningReflectorOptions`](LearningReflectorOptions.md) · [`MAX_KEY_INSIGHTS`](MAX_KEY_INSIGHTS.md) · [`ReflectChild`](ReflectChild.md) · [`ReflectInput`](ReflectInput.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/LearningReflector.ts#L62`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LearningReflector.ts#L62)

<!-- END GENERATED -->
