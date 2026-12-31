[MemoryJS Reference](../../index.md) / [agent](index.md) / extractJson

# extractJson

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/reconstruction/MemoryDistiller.ts:402`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/reconstruction/MemoryDistiller.ts#L402)

**Usage**

```ts
extractJson(raw)
```

Extract the first JSON object/array from a possibly noisy LLM completion.

## Import

```ts
import { extractJson } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function extractJson<T>(raw: string): T | undefined
```

## See Also

[`MemoryDistiller`](MemoryDistiller.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/reconstruction/MemoryDistiller.ts#L402`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/reconstruction/MemoryDistiller.ts#L402)

<!-- END GENERATED -->
