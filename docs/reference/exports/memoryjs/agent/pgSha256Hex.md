[MemoryJS Reference](../../index.md) / [agent](index.md) / pgSha256Hex

# pgSha256Hex

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/canonical.ts:29`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/canonical.ts#L29)

**Usage**

```ts
pgSha256Hex(input)
```

Computes the SHA-256 hash of a UTF-8 string.

## Import

```ts
import { pgSha256Hex } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** input - Text to hash.
- **Returns:** The hash as lowercase hexadecimal.

## TypeScript Signatures

```ts
function pgSha256Hex(input: string): string
```

## See Also

[`evaluationFingerprint`](evaluationFingerprint.md) · [`graphDigest`](graphDigest.md) · [`pgCanonicalJson`](pgCanonicalJson.md) · [`pgStorageKey`](pgStorageKey.md) · [`toolCatalogHash`](toolCatalogHash.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/canonical.ts#L29`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/canonical.ts#L29)

<!-- END GENERATED -->
