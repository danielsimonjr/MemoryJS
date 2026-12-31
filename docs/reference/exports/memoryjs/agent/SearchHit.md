[MemoryJS Reference](../../index.md) / [agent](index.md) / SearchHit

# SearchHit

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/harness/InteractionLogFormat.ts:268`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/InteractionLogFormat.ts#L268)

**Usage**

```ts
interface SearchHit
```

One ranked search result.

## Import

```ts
import type { SearchHit } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SearchHit
```

## Public Members

<a id="member-record"></a>
- `record: InteractionRecord` — The matching record, with its inline content.
<a id="member-score"></a>
- `score: number` — Relevance in [0, 1]. Lexical only: Jaccard similarity of token sets. With a semantic provider: the mean of Jaccard and the similarity from `calculateSimilarity`.

## See Also

[`InteractionAppendInput`](InteractionAppendInput.md) · [`InteractionKind`](InteractionKind.md) · [`InteractionLogError`](InteractionLogError.md) · [`InteractionLogOptions`](InteractionLogOptions.md) · [`InteractionRecord`](InteractionRecord.md) · [`InteractionSpill`](InteractionSpill.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/harness/InteractionLogFormat.ts#L268`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/InteractionLogFormat.ts#L268)

<!-- END GENERATED -->
