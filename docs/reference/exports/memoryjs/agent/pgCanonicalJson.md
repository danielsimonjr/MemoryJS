[MemoryJS Reference](../../index.md) / [agent](index.md) / pgCanonicalJson

# pgCanonicalJson

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/canonical.ts:19`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/canonical.ts#L19)

**Usage**

```ts
pgCanonicalJson(value)
```

Recursively sort object keys and stringify with no whitespace. Arrays keep their given order. `JSON.stringify` Unicode escapes are stable.

## Import

```ts
import { pgCanonicalJson } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function pgCanonicalJson(value: unknown): string
```

## See Also

[`evaluationFingerprint`](evaluationFingerprint.md) · [`graphDigest`](graphDigest.md) · [`pgSha256Hex`](pgSha256Hex.md) · [`pgStorageKey`](pgStorageKey.md) · [`toolCatalogHash`](toolCatalogHash.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/canonical.ts#L19`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/canonical.ts#L19)

<!-- END GENERATED -->
