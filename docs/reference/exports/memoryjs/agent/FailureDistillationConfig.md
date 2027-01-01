[MemoryJS Reference](../../index.md) / [agent](index.md) / FailureDistillationConfig

# FailureDistillationConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/FailureDistillation.ts:23`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/FailureDistillation.ts#L23)

**Usage**

```ts
interface FailureDistillationConfig
```

Configuration for FailureDistillation.

## Import

```ts
import type { FailureDistillationConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface FailureDistillationConfig
```

## Public Members

<a id="member-minlessonconfidence"></a>
- `minLessonConfidence?: number` — Minimum confidence required for a lesson to be persisted (default: 0.6)
<a id="member-maxcausechainlength"></a>
- `maxCauseChainLength?: number` — Maximum depth to follow causal chains (default: 5)
<a id="member-lessonentitytype"></a>
- `lessonEntityType?: string` — Entity type for generated lesson entities (default: 'lesson')

## See Also

[`FailureDistillation`](FailureDistillation.md) · [`FailureDistillationResult`](FailureDistillationResult.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/FailureDistillation.ts#L23`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/FailureDistillation.ts#L23)

<!-- END GENERATED -->
