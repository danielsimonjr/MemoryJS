[MemoryJS Reference](../../index.md) / [agent](index.md) / MemoryFormatterConfig

# MemoryFormatterConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/MemoryFormatter.ts:17`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/MemoryFormatter.ts#L17)

**Usage**

```ts
interface MemoryFormatterConfig
```

Configuration for MemoryFormatter.

## Import

```ts
import type { MemoryFormatterConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface MemoryFormatterConfig
```

## Public Members

<a id="member-defaultmaxtokens"></a>
- `defaultMaxTokens?: number` — Default maximum output tokens (default: 2000)
<a id="member-tokenmultiplier"></a>
- `tokenMultiplier?: number` — Token estimation multiplier (default: 1.3)
<a id="member-includetimestamps"></a>
- `includeTimestamps?: boolean` — Include timestamps in output (default: true)
<a id="member-includesalience"></a>
- `includeSalience?: boolean` — Include salience scores in output (default: false)
<a id="member-includememorytype"></a>
- `includeMemoryType?: boolean` — Include memory type in output (default: true)
<a id="member-prompttemplate"></a>
- `promptTemplate?: string` — Custom template for prompt format

## See Also

[`MemoryFormatter`](MemoryFormatter.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/MemoryFormatter.ts#L17`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/MemoryFormatter.ts#L17)

<!-- END GENERATED -->
