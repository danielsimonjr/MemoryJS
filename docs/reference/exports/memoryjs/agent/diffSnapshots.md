[MemoryJS Reference](../../index.md) / [agent](index.md) / diffSnapshots

# diffSnapshots

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/knowledge/knowledgeDigest.ts:203`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/knowledgeDigest.ts#L203)

**Usage**

```ts
diffSnapshots(a, b)
```

Compare two snapshot payloads. Pure: no storage access.

## Import

```ts
import { diffSnapshots } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** a - Source snapshot record.
- **Param:** b - Target snapshot record.
- **Returns:** The change set from `a` to `b`.

### TypeScript signatures

```ts
function diffSnapshots(a: KnowledgeSnapshotRecord, b: KnowledgeSnapshotRecord): KnowledgeDiff
```

## See Also

[`assertBudgetTokens`](assertBudgetTokens.md) · [`canonicalKnowledgeJson`](canonicalKnowledgeJson.md) · [`clone`](clone.md) · [`compareIds`](compareIds.md) · [`digestOf`](digestOf.md) · [`fitInOrder`](fitInOrder.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/knowledgeDigest.ts#L203`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/knowledgeDigest.ts#L203)

<!-- END GENERATED -->
