[MemoryJS Reference](../../index.md) / [agent](index.md) / LearningTraceDeps

# LearningTraceDeps

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/LearningTrace.ts:41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LearningTrace.ts#L41)

**Usage**

```ts
interface LearningTraceDeps
```

Write and relation paths used by LearningTrace.

## Import

```ts
import type { LearningTraceDeps } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface LearningTraceDeps
```

## Public Members

<a id="member-entitymanager"></a>
- `entityManager?: EntityManager` — Write path (pass `ctx.entityManager` so governance hooks apply). Defaults to a plain `EntityManager`.
<a id="member-relationmanager"></a>
- `relationManager?: RelationManager` — Relation path. Defaults to a plain `RelationManager` over the storage.

## See Also

[`LearningTrace`](LearningTrace.md) · [`LearningTraceOptions`](LearningTraceOptions.md) · [`TraceTree`](TraceTree.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/LearningTrace.ts#L41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LearningTrace.ts#L41)

<!-- END GENERATED -->
