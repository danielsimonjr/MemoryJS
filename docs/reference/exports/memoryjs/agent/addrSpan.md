[MemoryJS Reference](../../index.md) / [agent](index.md) / addrSpan

# addrSpan

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/harness/EvictionIndex.ts:157`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/EvictionIndex.ts#L157)

**Usage**

```ts
addrSpan(values)
```

Smallest and largest valid `e<n>` address among `values`. Non-string and malformed values are ignored.

## Import

```ts
import { addrSpan } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** values - Candidate addresses, typically read from entities
- **Returns:** The covering span, or undefined when no valid address is present

### TypeScript signatures

```ts
function addrSpan(values: unknown[]): { fromAddr: string; toAddr: string; } | undefined
```

## See Also

[`EvictionIndex`](EvictionIndex.md) · [`EvictionRange`](EvictionRange.md) · [`formatEvictionLine`](formatEvictionLine.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/harness/EvictionIndex.ts#L157`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/EvictionIndex.ts#L157)

<!-- END GENERATED -->
