[MemoryJS Reference](../../index.md) / [agent](index.md) / SemanticSimilarityProvider

# SemanticSimilarityProvider

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/harness/InteractionLogFormat.ts:335`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/InteractionLogFormat.ts#L335)

**Usage**

```ts
interface SemanticSimilarityProvider
```

Structural view of `SemanticSearch` used for the optional blended search. Only `calculateSimilarity` is needed.

## Import

```ts
import type { SemanticSimilarityProvider } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SemanticSimilarityProvider
```

## Public Members

<a id="member-calculatesimilarity"></a>
- `calculateSimilarity(a: string, b: string): Promise<number>` — Similarity of two texts in [0, 1]. May reject.

## See Also

[`InteractionAppendInput`](InteractionAppendInput.md) · [`InteractionKind`](InteractionKind.md) · [`InteractionLogError`](InteractionLogError.md) · [`InteractionLogOptions`](InteractionLogOptions.md) · [`InteractionRecord`](InteractionRecord.md) · [`InteractionSpill`](InteractionSpill.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/harness/InteractionLogFormat.ts#L335`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/InteractionLogFormat.ts#L335)

<!-- END GENERATED -->
