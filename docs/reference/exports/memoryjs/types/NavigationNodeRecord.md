[MemoryJS Reference](../../index.md) / [types](index.md) / NavigationNodeRecord

# NavigationNodeRecord

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/skills.ts:239`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/skills.ts#L239)

**Usage**

```ts
interface NavigationNodeRecord
```

A node of the corpus navigation tree (leaf = one source, higher levels = summaries).

## Import

```ts
import type { NavigationNodeRecord } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface NavigationNodeRecord
```

## Public Members

<a id="member-level"></a>
- `level: number` — Tree level; 0 for leaves.
<a id="member-ref"></a>
- `ref: string` — Source reference (leaf) or shard reference (summary).
<a id="member-title"></a>
- `title: string` — Node title.
<a id="member-summary"></a>
- `summary: string` — Summary text.
<a id="member-keywords"></a>
- `keywords: string[]` — Extracted keywords.
<a id="member-metadata"></a>
- `metadata: Record<string, unknown>` — Free-form structured metadata.
<a id="member-contenthash"></a>
- `contentHash: string` — Content hash used for conflict detection.
<a id="member-sourcerefs"></a>
- `sourceRefs: string[]` — Source references covered by this node.

## See Also

[`CoverageEntity`](CoverageEntity.md) · [`CoverageRecord`](CoverageRecord.md) · [`InstructionSection`](InstructionSection.md) · [`InstructionSetEntity`](InstructionSetEntity.md) · [`InstructionSetRecord`](InstructionSetRecord.md) · [`InstructionSetRole`](InstructionSetRole.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/skills.ts#L239`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/skills.ts#L239)

<!-- END GENERATED -->
