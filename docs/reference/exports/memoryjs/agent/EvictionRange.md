[MemoryJS Reference](../../index.md) / [agent](index.md) / EvictionRange

# EvictionRange

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/harness/EvictionIndex.ts:19`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/EvictionIndex.ts#L19)

**Usage**

```ts
interface EvictionRange
```

One evicted span of interactions.

## Import

```ts
import type { EvictionRange } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface EvictionRange
```

## Public Members

<a id="member-fromaddr"></a>
- `fromAddr: string` — First interaction address covered, `e<n>` with n >= 1.
<a id="member-toaddr"></a>
- `toAddr: string` — Last interaction address covered, `e<n>` with n >= 1.
<a id="member-summary"></a>
- `summary: string` — One-line description of the evicted content.
<a id="member-tokens"></a>
- `tokens: number` — Tokens freed by the eviction. Non-negative and finite.

## See Also

[`addrSpan`](addrSpan.md) · [`EvictionIndex`](EvictionIndex.md) · [`formatEvictionLine`](formatEvictionLine.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/harness/EvictionIndex.ts#L19`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/EvictionIndex.ts#L19)

<!-- END GENERATED -->
