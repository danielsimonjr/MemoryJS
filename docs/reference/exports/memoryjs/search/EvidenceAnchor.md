[MemoryJS Reference](../../index.md) / [search](index.md) / EvidenceAnchor

# EvidenceAnchor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/EvidencePathBuilder.ts:36`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/EvidencePathBuilder.ts#L36)

**Usage**

```ts
interface EvidenceAnchor
```

An anchor entity: a direct query match to trace evidence paths from.

## Import

```ts
import type { EvidenceAnchor } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface EvidenceAnchor
```

## Public Members

<a id="member-name"></a>
- `name: string` — Anchor entity name
<a id="member-vialayer"></a>
- `viaLayer: EvidenceLayer` — Search layer through which the anchor matched the query
<a id="member-score"></a>
- `score?: number` — Optional match strength; anchors are tried in descending score order so the strongest matches produce paths before the cap bites.

## See Also

[`DEFAULT_EVIDENCE_MAX_DEPTH`](DEFAULT_EVIDENCE_MAX_DEPTH.md) · [`DEFAULT_EVIDENCE_MAX_PATHS_PER_RESULT`](DEFAULT_EVIDENCE_MAX_PATHS_PER_RESULT.md) · [`EvidencePathBuilder`](EvidencePathBuilder.md) · [`EvidencePathSet`](EvidencePathSet.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/EvidencePathBuilder.ts#L36`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/EvidencePathBuilder.ts#L36)

<!-- END GENERATED -->
