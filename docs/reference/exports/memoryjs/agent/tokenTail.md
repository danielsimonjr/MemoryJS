[MemoryJS Reference](../../index.md) / [agent](index.md) / tokenTail

# tokenTail

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/tokenTail.ts:25`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/tokenTail.ts#L25)

**Usage**

```ts
tokenTail(text, maxTokens, tokenizer)
```

Keep the final `maxTokens` tokens of `text`, order preserved. Input that already encodes to `maxTokens` tokens or fewer is returned unchanged.

## Import

```ts
import { tokenTail } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function tokenTail(text: string, maxTokens: number, tokenizer: PGTokenizer): string
```

## See Also

[`concatTrajectories`](concatTrajectories.md) · [`PGTokenizer`](PGTokenizer.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/tokenTail.ts#L25`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/tokenTail.ts#L25)

<!-- END GENERATED -->
