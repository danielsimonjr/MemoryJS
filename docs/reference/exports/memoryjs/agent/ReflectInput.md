[MemoryJS Reference](../../index.md) / [agent](index.md) / ReflectInput

# ReflectInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/LearningReflector.ts:48`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LearningReflector.ts#L48)

**Usage**

```ts
interface ReflectInput
```

Input of LearningReflector.reflect.

## Import

```ts
import type { ReflectInput } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ReflectInput
```

## Public Members

<a id="member-traceid"></a>
- `traceId: string` — Recursive trace the round belongs to (fallback evidence).
<a id="member-round"></a>
- `round: number` — Round number, 0-based.
<a id="member-children"></a>
- `children: ReflectChild[]` — Child outcomes of the round.
<a id="member-mergenotes"></a>
- `mergeNotes: string[]` — Merge notes of the round.
<a id="member-strategy"></a>
- `strategy?: string` — Split strategy used this round, for the split hint.

## See Also

[`LearningReflector`](LearningReflector.md) · [`LearningReflectorOptions`](LearningReflectorOptions.md) · [`MAX_KEY_INSIGHTS`](MAX_KEY_INSIGHTS.md) · [`ReflectChild`](ReflectChild.md) · [`ReflectResult`](ReflectResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/LearningReflector.ts#L48`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LearningReflector.ts#L48)

<!-- END GENERATED -->
