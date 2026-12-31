[MemoryJS Reference](../../index.md) / [agent](index.md) / evaluationFingerprint

# evaluationFingerprint

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/canonical.ts:75`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/canonical.ts#L75)

**Usage**

```ts
evaluationFingerprint(parts)
```

Computes a fingerprint for evaluation settings, so a cached evaluation is reused only for identical settings.

## Import

```ts
import { evaluationFingerprint } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** parts - Settings that affect an evaluation score.
- **Returns:** The SHA-256 hash of the canonical JSON of `parts`.

### TypeScript signatures

```ts
function evaluationFingerprint(parts: Record<string, unknown>): string
```

## See Also

[`graphDigest`](graphDigest.md) · [`pgCanonicalJson`](pgCanonicalJson.md) · [`pgSha256Hex`](pgSha256Hex.md) · [`pgStorageKey`](pgStorageKey.md) · [`toolCatalogHash`](toolCatalogHash.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/canonical.ts#L75`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/canonical.ts#L75)

<!-- END GENERATED -->
