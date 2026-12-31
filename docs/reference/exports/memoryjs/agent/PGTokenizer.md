[MemoryJS Reference](../../index.md) / [agent](index.md) / PGTokenizer

# PGTokenizer

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/tokenTail.ts:16`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/tokenTail.ts#L16)

**Usage**

```ts
interface PGTokenizer
```

Tokenizer that converts text to token ids and back.

## Import

```ts
import type { PGTokenizer } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface PGTokenizer
```

## Public Members

<a id="member-encode"></a>
- `encode(text: string): number[]` — *Unverified: no doc comment*
<a id="member-decode"></a>
- `decode(tokens: number[]): string` — *Unverified: no doc comment*

## See Also

[`concatTrajectories`](concatTrajectories.md) · [`tokenTail`](tokenTail.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/tokenTail.ts#L16`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/tokenTail.ts#L16)

<!-- END GENERATED -->
