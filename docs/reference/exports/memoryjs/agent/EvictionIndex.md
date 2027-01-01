[MemoryJS Reference](../../index.md) / [agent](index.md) / EvictionIndex

# EvictionIndex

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/harness/EvictionIndex.ts:38`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/EvictionIndex.ts#L38)

**Usage**

```ts
new EvictionIndex()
```

Ordered, in-memory list of eviction ranges.

## Import

```ts
import { EvictionIndex } from '@danielsimonjr/memoryjs';
```

## Details

- Ranges are kept in insertion order. The index stores copies, so callers may reuse their objects after `record`.

### TypeScript signatures

```ts
class EvictionIndex
new EvictionIndex(): EvictionIndex
```

## Public Members

<a id="member-record"></a>
- `record(range: EvictionRange): void` — Append an eviction range. Recording the same `(fromAddr, toAddr)` again replaces the earlier entry's summary and tokens in place instead of adding a duplicate.
<a id="member-recordspill"></a>
- `recordSpill(addrs: unknown[], summary: string, tokens: unknown): boolean` — Record the span covered by spilled entities' `interactionAddr` values. Total: never throws. Does nothing when no entity carries a valid address. Non-finite or negative `tokens` are recorded as 0.
<a id="member-list"></a>
- `list(): EvictionRange[]` — All recorded ranges, oldest first.
<a id="member-latest"></a>
- `latest(n: number): EvictionRange[]` — The most recent `n` ranges, oldest first.
<a id="member-clear"></a>
- `clear(): void` — Remove every recorded range.
<a id="member-size"></a>
- `size: number` — Number of recorded ranges.

## See Also

[`addrSpan`](addrSpan.md) · [`EvictionRange`](EvictionRange.md) · [`formatEvictionLine`](formatEvictionLine.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/harness/EvictionIndex.ts#L38`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/EvictionIndex.ts#L38)

<!-- END GENERATED -->
