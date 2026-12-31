[MemoryJS Reference](../../index.md) / [agent](index.md) / graphDigest

# graphDigest

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/canonical.ts:37`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/canonical.ts#L37)

**Usage**

```ts
graphDigest(snapshot)
```

Semantic digest of a snapshot. Excludes `graphId`, `revisionId`, `parentRevisionId`, and any timestamps.

## Import

```ts
import { graphDigest } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function graphDigest(snapshot: PGSnapshot): string
```

## See Also

[`evaluationFingerprint`](evaluationFingerprint.md) · [`pgCanonicalJson`](pgCanonicalJson.md) · [`pgSha256Hex`](pgSha256Hex.md) · [`pgStorageKey`](pgStorageKey.md) · [`toolCatalogHash`](toolCatalogHash.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/canonical.ts#L37`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/canonical.ts#L37)

<!-- END GENERATED -->
