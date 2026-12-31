[MemoryJS Reference](../../index.md) / [agent](index.md) / SpilloverResult

# SpilloverResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ContextWindowManager.ts:113`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ContextWindowManager.ts#L113)

**Usage**

```ts
interface SpilloverResult
```

Spillover tracking result.

## Import

```ts
import type { SpilloverResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SpilloverResult
```

## Public Members

<a id="member-spilledentities"></a>
- `spilledEntities: ExcludedEntity[]` — Entities that didn't fit in context
<a id="member-suggestions"></a>
- `suggestions: string[]` — Suggestions for pagination/follow-up
<a id="member-spilledtokens"></a>
- `spilledTokens: number` — Token count of spilled content
<a id="member-nextpagecursor"></a>
- `nextPageCursor?: string` — Next page cursor for pagination

## See Also

[`ContextWindowManager`](ContextWindowManager.md) · [`PrioritizeOptions`](PrioritizeOptions.md) · [`WakeUpOptions`](WakeUpOptions.md) · [`WakeUpResult`](WakeUpResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ContextWindowManager.ts#L113`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ContextWindowManager.ts#L113)

<!-- END GENERATED -->
