[MemoryJS Reference](../../index.md) / [agent](index.md) / FailureDistillationResult

# FailureDistillationResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/FailureDistillation.ts:35`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/FailureDistillation.ts#L35)

**Usage**

```ts
interface FailureDistillationResult
```

Result of a distillation operation.

## Import

```ts
import type { FailureDistillationResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface FailureDistillationResult
```

## Public Members

<a id="member-sessionid"></a>
- `sessionId: string` — Session ID that was analyzed
<a id="member-lessons"></a>
- `lessons: DistilledLesson[]` — Distilled lessons produced
<a id="member-createdentities"></a>
- `createdEntities: string[]` — Names of created procedural memory entities
<a id="member-episodesanalyzed"></a>
- `episodesAnalyzed: number` — Number of episodic memory entities analyzed

## See Also

[`FailureDistillation`](FailureDistillation.md) · [`FailureDistillationConfig`](FailureDistillationConfig.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/FailureDistillation.ts#L35`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/FailureDistillation.ts#L35)

<!-- END GENERATED -->
