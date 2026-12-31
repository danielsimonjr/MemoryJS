[MemoryJS Reference](../../index.md) / [agent](index.md) / RewriteResult

# RewriteResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/retrieval/QueryRewriter.ts:36`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/retrieval/QueryRewriter.ts#L36)

**Usage**

```ts
interface RewriteResult
```

Result of a query rewrite.

## Import

```ts
import type { RewriteResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RewriteResult
```

## Public Members

<a id="member-query"></a>
- `query: string` — The expanded query string.
<a id="member-expansiontokens"></a>
- `expansionTokens: string[]` — Tokens added to the original query.

## See Also

[`QueryRewriter`](QueryRewriter.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/retrieval/QueryRewriter.ts#L36`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/retrieval/QueryRewriter.ts#L36)

<!-- END GENERATED -->
