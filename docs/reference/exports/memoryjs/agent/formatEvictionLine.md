[MemoryJS Reference](../../index.md) / [agent](index.md) / formatEvictionLine

# formatEvictionLine

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/harness/EvictionIndex.ts:143`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/EvictionIndex.ts#L143)

**Usage**

```ts
formatEvictionLine(range)
```

Format a range as an `[evicted]` line.

## Import

```ts
import { formatEvictionLine } from '@danielsimonjr/memoryjs';
```

## Details

- The summary is trimmed and every run of line breaks (with surrounding spaces) becomes one space. A literal `[evicted]:` in the summary becomes `[evicted]`, so a summary cannot imitate a range line.
- **Param:** range - Range to format
- **Returns:** A line such as `[evicted]: e12–e48 — <summary>`

### TypeScript signatures

```ts
function formatEvictionLine(range: EvictionRange): string
```

## See Also

[`addrSpan`](addrSpan.md) · [`EvictionIndex`](EvictionIndex.md) · [`EvictionRange`](EvictionRange.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/harness/EvictionIndex.ts#L143`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/EvictionIndex.ts#L143)

<!-- END GENERATED -->
