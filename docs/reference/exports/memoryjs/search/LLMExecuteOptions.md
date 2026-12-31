[MemoryJS Reference](../../index.md) / [search](index.md) / LLMExecuteOptions

# LLMExecuteOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/LLMSearchExecutor.ts:24`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/LLMSearchExecutor.ts#L24)

**Usage**

```ts
interface LLMExecuteOptions
```

Per-call options; with `explain`, each result carries its evidence paths.

## Import

```ts
import type { LLMExecuteOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface LLMExecuteOptions
```

## Public Members

<a id="member-explain"></a>
- `explain?: boolean` — *Unverified: no doc comment*
<a id="member-explainoptions"></a>
- `explainOptions?: EvidencePathOptions` — *Unverified: no doc comment*
<a id="member-graph"></a>
- `graph?: ReadonlyKnowledgeGraph` — *Unverified: no doc comment*

## See Also

[`ExecutorGraphSource`](ExecutorGraphSource.md) · [`ExplainedEntityResult`](ExplainedEntityResult.md) · [`LLMSearchExecutor`](LLMSearchExecutor.md) · [`LLMSearchExecutorOptions`](LLMSearchExecutorOptions.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/LLMSearchExecutor.ts#L24`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/LLMSearchExecutor.ts#L24)

<!-- END GENERATED -->
