[MemoryJS Reference](../../index.md) / [agent](index.md) / DiagnoseOptions

# DiagnoseOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/Diagnoser.ts:95`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/Diagnoser.ts#L95)

**Usage**

```ts
interface DiagnoseOptions
```

Options for {@link Diagnoser.diagnose}.

## Import

```ts
import type { DiagnoseOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface DiagnoseOptions
```

## Public Members

<a id="member-sessionid"></a>
- `sessionId?: string` — Session the failures belong to (provenance and reflection lookup).
<a id="member-signal"></a>
- `signal?: AbortSignal` — Optional abort signal. An abort rejects with `AbortError` (from `ConcurrencyLimiter`); no fallback diagnosis is produced. Failure records already decided in this round are flushed before the abort propagates.
<a id="member-traceid"></a>
- `traceId?: string` — Learning trace the round belongs to; part of the dedup key (default `''`).
<a id="member-dedup"></a>
- `dedup?: FailureDedupStore` — Dedup store (default: an in-memory map owned by this instance).

## See Also

[`DiagnoseItem`](DiagnoseItem.md) · [`Diagnoser`](Diagnoser.md) · [`DiagnoserDeps`](DiagnoserDeps.md) · [`FailureDedupStore`](FailureDedupStore.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/Diagnoser.ts#L95`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/Diagnoser.ts#L95)

<!-- END GENERATED -->
