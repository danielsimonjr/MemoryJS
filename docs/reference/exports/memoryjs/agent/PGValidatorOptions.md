[MemoryJS Reference](../../index.md) / [agent](index.md) / PGValidatorOptions

# PGValidatorOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphValidator.ts:21`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/ProceduralGraphValidator.ts#L21)

**Usage**

```ts
interface PGValidatorOptions
```

Options for snapshot validation: the tool catalog and whether to enforce it, paper-compatible mode, static mode, and the baseline node ids.

## Import

```ts
import type { PGValidatorOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface PGValidatorOptions
```

## Public Members

<a id="member-toolcatalog"></a>
- `toolCatalog?: readonly string[]` — *Unverified: no doc comment*
<a id="member-enforcetoolcatalog"></a>
- `enforceToolCatalog: boolean` — *Unverified: no doc comment*
<a id="member-papercompatible"></a>
- `paperCompatible: boolean` — *Unverified: no doc comment*
<a id="member-staticmode"></a>
- `staticMode?: boolean` — *Unverified: no doc comment*
<a id="member-baselinenodeids"></a>
- `baselineNodeIds?: readonly string[]` — *Unverified: no doc comment*

## See Also

[`applyCyclePolicy`](applyCyclePolicy.md) · [`prepareCandidate`](prepareCandidate.md) · [`validateSnapshot`](validateSnapshot.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphValidator.ts#L21`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/ProceduralGraphValidator.ts#L21)

<!-- END GENERATED -->
