[MemoryJS Reference](../../index.md) / [agent](index.md) / toolCatalogHash

# toolCatalogHash

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/canonical.ts:53`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/canonical.ts#L53)

**Usage**

```ts
toolCatalogHash(tools)
```

SHA-256 of the canonical JSON of the sorted unique tool names.

## Import

```ts
import { toolCatalogHash } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function toolCatalogHash(tools: readonly string[]): string
```

## See Also

[`evaluationFingerprint`](evaluationFingerprint.md) · [`graphDigest`](graphDigest.md) · [`pgCanonicalJson`](pgCanonicalJson.md) · [`pgSha256Hex`](pgSha256Hex.md) · [`pgStorageKey`](pgStorageKey.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/canonical.ts#L53`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/canonical.ts#L53)

<!-- END GENERATED -->
