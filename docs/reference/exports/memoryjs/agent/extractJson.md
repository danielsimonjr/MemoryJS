[MemoryJS Reference](../../index.md) / [agent](index.md) / extractJson

# extractJson

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/reconstruction/MemoryDistiller.ts:402`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/reconstruction/MemoryDistiller.ts#L402)

**Usage**

```ts
extractJson(raw)
```

Extract the first JSON object/array from a possibly noisy LLM completion.

## Import

```ts
import { extractJson } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function extractJson<T>(raw: string): T | undefined
```

## See Also

[`MemoryDistiller`](MemoryDistiller.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/reconstruction/MemoryDistiller.ts#L402`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/reconstruction/MemoryDistiller.ts#L402)

<!-- END GENERATED -->
