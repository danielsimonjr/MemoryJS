[MemoryJS Reference](../../index.md) / [utils](index.md) / ENGLISH_STOPWORDS_SMALL

# ENGLISH_STOPWORDS_SMALL

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/utils/textSimilarity.ts:61`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/textSimilarity.ts#L61)

**Usage**

```ts
ENGLISH_STOPWORDS_SMALL
```

Common English stopwords (conservative list). Retains short but meaningful tokens such as "PR", "AI" and "go", and drops function words such as "is" and "the".

## Import

```ts
import { ENGLISH_STOPWORDS_SMALL } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
const ENGLISH_STOPWORDS_SMALL: ReadonlySet<string>
```

## See Also

[`buildTFVector`](buildTFVector.md) · [`calculateTextSimilarity`](calculateTextSimilarity.md) · [`cosineSimilarity`](cosineSimilarity.md) · [`textCosineSimilarity`](textCosineSimilarity.md) · [`textTokenize`](textTokenize.md) · [`tokenizeStripped`](tokenizeStripped.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/textSimilarity.ts#L61`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/textSimilarity.ts#L61)

<!-- END GENERATED -->
