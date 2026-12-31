[MemoryJS Reference](../../index.md) / [agent](index.md) / SplitContext

# SplitContext

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/SplitStrategies.ts:36`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/SplitStrategies.ts#L36)

**Usage**

```ts
interface SplitContext
```

Optional evidence a split strategy may consult.

## Import

```ts
import type { SplitContext } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SplitContext
```

## Public Members

<a id="member-diagnoses"></a>
- `diagnoses?: Record<string, Diagnosis>` — Diagnoses keyed by task id.
<a id="member-feedback"></a>
- `feedback?: Record<string, { allPass: boolean; criteria: Array<{ criterionId: string; pass: boolean; }>; }>` — Judged feedback keyed by task id.
<a id="member-skillmatch"></a>
- `skillMatch?: ((task: TaskRecord) => Promise<string | undefined> | string | undefined)` — Returns the top matching skill id for a task, if any.
<a id="member-keyinsights"></a>
- `keyInsights?: string[]` — Reflection insights; an exact `prefer-split:<name>` token is preferred among tied `auto` candidates.

## See Also

[`isPartition`](isPartition.md) · [`split`](split.md) · [`TaskSubset`](TaskSubset.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/SplitStrategies.ts#L36`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/SplitStrategies.ts#L36)

<!-- END GENERATED -->
