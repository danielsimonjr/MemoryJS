[MemoryJS Reference](../../index.md) / [agent](index.md) / pgStorageKey

# pgStorageKey

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/canonical.ts:62`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/canonical.ts#L62)

**Usage**

```ts
pgStorageKey(kind, tuple)
```

Bounded storage key: `pg:<kind>:<sha256(canonicalJson(tuple))>`. Always well under 100 characters (A5).

## Import

```ts
import { pgStorageKey } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function pgStorageKey(kind: "graph" | "revision" | "node" | "evaluation" | "rejection" | "run" | "head", tuple: readonly string[]): string
```

## See Also

[`evaluationFingerprint`](evaluationFingerprint.md) · [`graphDigest`](graphDigest.md) · [`pgCanonicalJson`](pgCanonicalJson.md) · [`pgSha256Hex`](pgSha256Hex.md) · [`toolCatalogHash`](toolCatalogHash.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/canonical.ts#L62`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/canonical.ts#L62)

<!-- END GENERATED -->
