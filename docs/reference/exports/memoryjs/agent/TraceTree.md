[MemoryJS Reference](../../index.md) / [agent](index.md) / TraceTree

# TraceTree

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/LearningTrace.ts:55`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LearningTrace.ts#L55)

**Usage**

```ts
interface TraceTree
```

A trace with its child traces, as rebuilt by LearningTrace.load.

## Import

```ts
import type { TraceTree } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface TraceTree
```

## Public Members

<a id="member-record"></a>
- `record: LearningTraceRecord` — Record of this trace.
<a id="member-children"></a>
- `children: TraceTree[]` — Child traces, ordered by round then id.

## See Also

[`LearningTrace`](LearningTrace.md) · [`LearningTraceDeps`](LearningTraceDeps.md) · [`LearningTraceOptions`](LearningTraceOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/LearningTrace.ts#L55`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LearningTrace.ts#L55)

<!-- END GENERATED -->
